import React,{useEffect,useRef,useState} from 'react';
import {createStage} from './stage.js';
import {createMusic} from './audio.js';
import {christmasTracks} from './music-tracks.js';
import {initialLocalTrack,playlist} from './preloaded-music.js';
import {startHands} from './hands.js';
import {defaults} from './tree.js';
import {defaultWeather, weatherPresets, weatherByNumber} from './weather.js';
import {Icon} from './Icons.jsx';
import {Cover} from './Cover.jsx';
import {Prelude} from './Prelude.jsx';
import {GuideBooklet} from './GuideBooklet.jsx';
import {ChristmasCountdown} from './ChristmasCountdown.jsx';
import {WishGifts} from './WishGifts.jsx';
const bearings = ['N','NE','E','SE','S','SW','W','NW'];
const scenes=[['tree','tree','圣诞树'],['float','spark','星光漂浮']];
const panelPages=[['guide','操作指南'],['scene','布置'],['album','相册'],['music','音乐'],['settings','设置']];
const audioFormats=['MP3','M4A','AAC','WAV','OGG','OPUS','FLAC'];
const audioAccept=audioFormats.map(format=>'.'+format.toLowerCase()).join(',');
const guideTopics=[
  {
    title:'旋转与缩放', icon:'orbit',
    pointer:[['旋转视角','拖动画面旋转'],['拉近或拉远','滚轮或双指缩放']],
    gesture:['旋转圣诞树','左右移动手掌转动树身和相框，上下移动调整视角'],
  },
  {
    title:'绽放星光', icon:'spark',
    pointer:[['绽放星光','按住画面绽放，松开聚拢']],
    gesture:['绽放星光','五指张开绽放，握拳收回'],
  },
  {
    title:'查看照片', icon:'album',
    pointer:[['查看照片','悬停或轻点相框']],
    gesture:['选择照片','捏合选中镜头前最近的相框，松开归位'],
  },
  {
    title:'礼物与天气', icon:'gift',
    pointer:[['落下礼物','右键落礼'],['切换天气','在布置中切换天气']],
    gesture:['切换天气','收起拇指，保持手势片刻。1 极光夜、2 晴夜、3 降雪、4 薄雾'],
  },
];
const guideGroups=[
  ['鼠标与触屏','mouse',guideTopics.flatMap(topic=>topic.pointer)],
  ['摄像头手势','hand',guideTopics.map(topic=>topic.gesture)],
];
const emptyHand={visible:false,pinched:false,palm:false,fist:false};
function Button({icon,label,onClick,className='',...rest}){return <button className={'icon-btn '+className} title={label} aria-label={label} onClick={onClick} {...rest}><Icon name={icon}/></button>;}
function Range({label,value,min,max,step=1,onChange}){return <label className="range"><span>{label}<output>{value.toLocaleString('en-US')}</output></span><input type="range" min={min} max={max} step={step} value={value} style={{'--pct':(value-min)/(max-min)*100+'%'}} onChange={e=>onChange(+e.target.value)}/></label>;}
export default function App(){
  const [opening,setOpening]=useState(true);
  const [booklet,setBooklet]=useState(null);
  const wishGifts = useRef(null);
  const canvas=useRef(),stage=useRef(),sound=useRef(),video=useRef(),compass=useRef(),upload=useRef(),audioUpload=useRef(),camSession=useRef(),timer=useRef();
  const [mode,setMode]=useState('tree'),[cfg,setCfg]=useState(defaults),[panel,setPanel]=useState(''),[rows,setRows]=useState([]),[notice,setNotice]=useState(''),[fatal,setFatal]=useState(''),[busy,setBusy]=useState(false);
  const [weather,setWeather]=useState(defaultWeather);
  const [track,setTrack]=useState({...initialLocalTrack,playing:false,loading:false}),[audioDragging,setAudioDragging]=useState(false);
  const [onlineTrack,setOnlineTrack]=useState(playlist[0].recording?null:playlist[0]),[onlinePlayerOpen,setOnlinePlayerOpen]=useState(false);
  const [cam,setCam]=useState('off'),[status,setStatus]=useState('摄像头未启用'),[fold,setFold]=useState(false),[ready,setReady]=useState(false);
  const msg=s=>{setNotice(s);clearTimeout(timer.current);timer.current=setTimeout(()=>setNotice(''),4800);};
  useEffect(()=>{
    const music=createMusic(setTrack,error=>msg(error.message));sound.current=music;
    let engine;
    const id=requestAnimationFrame(()=>{try{engine=createStage(canvas.current,music,heading=>{compass.current?.style.setProperty('--bearing',-heading*2+'px');},()=>wishGifts.current?.drop());stage.current=engine;setReady(true);engine.album.list().then(setRows).catch(e=>msg('相册读取失败 · '+e.message));}catch(e){console.error(e);setFatal('三维场景需要 WebGL 2。请在浏览器设置中开启图形加速，或尝试低配模式。');}});
    const lost=e=>{e.preventDefault();setFatal('图形设备连接已中断。请重新打开页面以恢复场景。');};const surface=canvas.current;surface.addEventListener('webglcontextlost',lost);
    return ()=>{cancelAnimationFrame(id);surface.removeEventListener('webglcontextlost',lost);camSession.current?.abort();engine?.dispose();music.dispose();clearTimeout(timer.current);};
  },[]);
  useEffect(()=>{stage.current?.config(cfg);},[cfg,ready]);
  useEffect(()=>{stage.current?.setWeather(weather);},[weather,ready]);
  useEffect(()=>{stage.current?.setMode(mode);},[mode,ready]);
  useEffect(()=>{const close=e=>{if(e.key==='Escape'&&!booklet)setPanel('');};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[booklet]);
  function set(key,value){setCfg(c=>({...c,[key]:value}));}
  function togglePanel(p){setPanel(prev=>prev===p?'':p);}
  function restoreLayout(){
    setCfg({...defaults});
    setWeather(defaultWeather);
  }
  function resetScene(){
    restoreLayout();
    setMode('tree');
    stage.current.resetView();
    msg('已恢复默认布置和视角');
  }
  function finishOpening(){setOpening(false);setBooklet('intro');}
  function skipOpening(){stage.current?.finishEntrance();finishOpening();}
  function stopCamera(){camSession.current?.abort();camSession.current=null;stage.current?.hand(emptyHand);setCam('off');setStatus('摄像头未启用');}
  async function camera(){
    if(cam!=='off'){stopCamera();return;}
    const ctrl=new AbortController();camSession.current=ctrl;setCam('loading');setStatus('正在连接摄像头');
    try{await startHands(video.current,{signal:ctrl.signal,onStatus:s=>{if(!ctrl.signal.aborted)setStatus(s);},onError:e=>{if(!ctrl.signal.aborted){stopCamera();msg(e.message);}},onFrame:f=>{
      if(ctrl.signal.aborted)return;
      if(f.weatherNumber)setWeather(weatherByNumber[f.weatherNumber]);
      return stage.current?.hand(f);
    }});
      if(!ctrl.signal.aborted)setCam('on');
    }catch(e){if(!ctrl.signal.aborted){stopCamera();msg(e.message);}}
  }
  async function add(files){if(!files?.length||!stage.current)return;setBusy(true);try{const r=await stage.current.album.add(files);setRows(r);msg('照片已保存到本机相册');}catch(e){msg('添加失败 · '+e.message);}finally{setBusy(false);if(upload.current)upload.current.value='';}}
  const audioAction=(fn,...args)=>{sound.current?.[fn](...args)?.catch(e=>msg(e.message));};
  function openOnlineSong(song){
    audioAction('stop');
    setOnlineTrack(song);
    setOnlinePlayerOpen(true);
    setPanel('');
  }
  function useLocalAudio(fn,...args){
    setOnlinePlayerOpen(false);
    setOnlineTrack(null);
    audioAction(fn,...args);
  }
  function toggleMusic(){
    if(!onlineTrack){audioAction('toggle');return;}
    if(onlinePlayerOpen)setOnlinePlayerOpen(false);
    else openOnlineSong(onlineTrack);
  }
  function chooseDefaultSong(song){
    if(song.recording)useLocalAudio('choose',song.id);
    else openOnlineSong(song);
  }
  function nextSong(){
    const index=playlist.findIndex(song=>song.id===(onlineTrack??track).id);
    chooseDefaultSong(playlist[(index+1)%playlist.length]);
  }
  function importAudio(files){
    if(!files.length)return;
    if(files.length>1){msg('请一次选择一个音频文件。');return;}
    const file=files[0];
    const format=file.name.match(/\.([^.]+)$/)?.[1].toUpperCase();
    if(!file.size||!audioFormats.includes(format)){msg('请选择下方所列格式的有效音频文件。');return;}
    useLocalAudio('importFile',file);
  }
  const audioActive=track.playing||track.loading;
  const displayedTrack=onlineTrack??track;
  const full=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();if(p)p.catch(()=>msg('此浏览器未开放全屏功能'));else msg('此浏览器未开放全屏功能');};
  return <main className={opening && !fatal ? 'has-prelude' : ''}>
    <canvas ref={canvas} className="world" aria-label="可旋转和缩放的三维极光圣诞树"/>
    <div className="shade"/>
    <WishGifts ref={wishGifts}/>
    <header><div className="brand"><span className="brandmark"><Icon name="star" size={27}/></span><span>极光观测站<small>AURORA OBSERVATORY</small></span></div>
      <div className="compass" aria-hidden="true" ref={compass}><div className="tape">
        {Array.from({length:13},(_,i)=>{const index=i-2;
          return <span key={index} style={{left:index*90}}>{bearings[(index+8)%8]}</span>;
        })}
      </div><em/></div>
      <div className="header-actions">
        <button className={'sound-btn '+(track.playing?'on':'')} onClick={toggleMusic}><i className="bars"><b/><b/><b/><b/></i>{onlinePlayerOpen?'关闭在线播放器':track.loading?'正在载入音乐':track.playing?'音乐已开启':'开启音乐'}</button>
        <span className="short-rule"/>
        <Button icon="full" label="切换全屏" onClick={full}/>
      </div>
    </header>
    <section className={'hero '+(panel?'obscured':'')} aria-label="展示模式">
      <div className="eyebrow"><i/> 极光圣诞树</div><h1>Aurora<br/><em>Noël<span>.</span></em></h1>
      <div className="mode-switch" aria-label="展示模式">{scenes.map(([id,ic,label])=><button key={id} aria-pressed={mode===id} onClick={()=>setMode(id)}><Icon name={ic} size={16}/>{label}</button>)}</div>
      <ChristmasCountdown/>
    </section>
    <nav className="tools">
      <button aria-expanded={!!panel} onClick={()=>setPanel(panel?'':'guide')}><Icon name="sliders"/>控制面板</button>
      <button type="button" className="firework-button" title="放烟花" aria-label="放烟花" disabled={!ready} onClick={()=>stage.current?.launchFirework()}>
        <Icon name="firework" size={17}/><span>烟花</span>
      </button>
    </nav>
    {panel&&<section className="drawer" aria-label="控制面板">
      <div className="drawer-head"><h2><Icon name="sliders" size={17}/> 控制面板</h2><Button icon="close" label="关闭面板" onClick={()=>setPanel('')}/></div>
      <nav className="panel-pages" aria-label="面板栏目">{panelPages.map(([key,label])=><button key={key} aria-current={panel===key?'page':undefined} onClick={()=>setPanel(key)}>{label}</button>)}</nav>
      <div key={panel} className="panel-content">
      {panel==='guide'&&guideGroups.map(([title,icon,actions])=><section key={title} className="guide-group"><h3><Icon name={icon} size={15}/>{title}</h3><dl>{actions.map(([action,input])=><div key={action}><dt>{action}</dt><dd>{input}</dd></div>)}</dl></section>)}
      {panel==='guide'&&<button className="text-btn" onClick={()=>setBooklet('panel')}>打开使用手册</button>}
      {panel==='scene'&&<>
        <fieldset className="weather-switch">
          <legend>天气</legend>
          <div>
            {Object.entries(weatherPresets).map(([id,preset])=>
              <button key={id} type="button" aria-pressed={weather===id} onClick={()=>setWeather(id)}>{weatherByNumber.indexOf(id)} {preset.label}</button>
            )}
          </div>
        </fieldset>
        <Range label="星光粒子" value={cfg.count} min={1000} max={10000} step={100} onChange={v=>set('count',v)}/>
        <div className="palette">{[['gold','主色'],['accent','点缀色']].map(([k,t])=><label key={k}>{t}<input type="color" aria-label={t} value={cfg[k]} onChange={e=>set(k,e.target.value)}/></label>)}</div>
        <Range label="金属礼盒" value={cfg.gifts} min={0} max={600} onChange={v=>set('gifts',v)}/>
        <Range label="玻璃彩球" value={cfg.balls} min={0} max={600} onChange={v=>set('balls',v)}/>
        <button className="text-btn" onClick={restoreLayout}>恢复默认布置</button>
      </>}
      {panel==='album'&&<><p>照片保存在此浏览器中，添加后会环绕树身。</p><input ref={upload} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={e=>add(e.target.files)}/><button className="drop" disabled={busy||!ready} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(!busy)add(e.dataTransfer.files);}} onClick={()=>upload.current.click()}><Icon name="upload"/><strong>{busy?'正在装框…':'添加照片'}</strong><small>JPG / PNG / WEBP</small></button><div className="thumbs">{rows.map(r=><figure key={r.id}><img src={r.url} alt={r.name}/><button aria-label={'移除 '+r.name} onClick={async()=>{try{setRows(await stage.current.album.remove(r.id));}catch(e){msg(e.message);}}}>×</button></figure>)}</div></>}
      {panel==='music'&&<>
        <h3 className="music-heading">默认歌单</h3>
        <ul className="music-tracks" aria-label="默认歌单">
          {playlist.map(song=><li key={song.id}>
            <button type="button" className="music-track" aria-current={displayedTrack.id===song.id?'true':undefined} onClick={()=>chooseDefaultSong(song)}>
              <span className="music-track-icon"><Icon name={!onlineTrack&&audioActive&&track.id===song.id?'pause':'play'} size={15}/></span>
              <span className="music-track-name" lang="en"><strong>{song.title}</strong>{song.artist&&<small>{song.artist}</small>}</span>
            </button>
          </li>)}
        </ul>
        <details className="audio-file-import">
          <summary>导入音频文件</summary>
          <input ref={audioUpload} type="file" aria-label="音频文件" accept={audioAccept} hidden onChange={e=>{
            importAudio(e.currentTarget.files);
            e.currentTarget.value='';
          }}/>
          <button type="button" className={'drop'+(audioDragging?' is-dragging':'')}
            aria-describedby="audio-file-types" onClick={()=>audioUpload.current.click()}
            onDragOver={e=>{
              e.preventDefault();
              if(e.dataTransfer.types.includes('Files')){
                e.dataTransfer.dropEffect='copy';
                setAudioDragging(true);
              }
            }}
            onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget))setAudioDragging(false);}}
            onDrop={e=>{
              e.preventDefault();
              setAudioDragging(false);
              importAudio(e.dataTransfer.files);
            }}>
            <Icon name="upload"/>
            <strong>点击选择或拖入音频文件</strong>
          </button>
          <small id="audio-file-types">支持 {audioFormats.join(' / ')}</small>
        </details>
      </>}
      {panel==='settings'&&<><p>恢复默认天气、配色、粒子和装饰数量，并回到圣诞树的初始视角。</p><button className="confirm" disabled={!ready} onClick={resetScene}>重置场景</button></>}
      </div>
    </section>}
    <section className={'player '+(track.playing?'playing':'')} aria-label="音乐播放器">
      <button className="art-btn" title="音乐设置" aria-label="音乐设置" onClick={()=>togglePanel('music')}><Cover/></button>
      <button className="track-name" title="选择音乐" onClick={()=>togglePanel('music')}>
        <small><Icon name="headphones" size={12}/>{onlineTrack?'在线音乐':track.preloaded||track.recording||track.imported?'本机音频':'圣诞曲目'}</small>
        <strong>{displayedTrack.title}</strong>
        {(displayedTrack.artist||displayedTrack.english)&&<em>{displayedTrack.artist||displayedTrack.english}</em>}
      </button>
      <button className="play-btn" aria-label={onlineTrack?(onlinePlayerOpen?'关闭在线播放器':'打开在线播放器'):track.loading?'取消载入':track.playing?'暂停':'播放'} onClick={toggleMusic}>
        <Icon name={onlinePlayerOpen?'close':audioActive?'pause':'play'} size={18}/>
      </button>
      <Button icon="next" label="下一首" onClick={nextSong}/>
    </section>
    {onlinePlayerOpen&&onlineTrack&&<section className="online-music-player" aria-label="在线播放器">
      <div className="online-music-head"><span>Apple Music</span><Button icon="close" label="关闭 Apple Music" onClick={()=>setOnlinePlayerOpen(false)}/></div>
      {navigator.onLine
        ? <iframe key={onlineTrack.id} title={onlineTrack.title+' · Apple Music'} height="150" allow="autoplay *; encrypted-media *"
            src={'https://embed.music.apple.com/us/album/'+onlineTrack.album+'?i='+onlineTrack.id+'&l=zh-Hans'}/>
        : <p>联网后可播放在线曲目。</p>}
      <div className="online-music-actions">
        <button type="button" onClick={()=>useLocalAudio('choose',christmasTracks[0].id)}>播放离线曲目</button>
        <a href={'https://music.apple.com/us/song/'+onlineTrack.id} target="_blank" rel="noreferrer">在 Apple Music 打开 ↗</a>
      </div>
    </section>}
    <section className={'camera-card '+(fold?'fold ':'')+(cam==='on'?'stream':'')}>
      <div className="cam-head"><span><Icon name="hand" size={15}/>手势控制</span><Button icon={fold?'plus':'minus'} label={fold?'展开预览':'收起预览'} onClick={()=>setFold(!fold)}/></div>
      <div className="cam-body"><video muted playsInline ref={video}/><i className="corner tl"/><i className="corner tr"/><i className="corner bl"/><i className="corner br"/>
      {cam!=='on'&&<button className="cam-start" onClick={camera} disabled={!ready}><Icon name="hand" size={24}/>{cam==='loading'?'取消连接':'启用摄像头'}</button>}
      {cam==='on'&&<button className="cam-stop" onClick={stopCamera}>关闭</button>}</div>
      <div className="cam-status"><i/>{status}</div>
      {!fold&&<div className="cam-gesture-tip">1 极光夜 · 2 晴夜<br/>3 降雪 · 4 薄雾</div>}
    </section>
    <footer><div className="status"><i/>{ready?'场景实时渲染':fatal?'场景未启动':'正在点亮星光'}</div><div className="hints"><span><Icon name="orbit"/>拖动旋转</span><span><Icon name="zoom"/>滚轮 / 双指缩放</span><span><Icon name="spark"/>右键落礼 · 左键按住绽放</span></div><div className="signature">AURORA NOËL</div></footer>
    {notice&&<div role="status" className="toast">{notice}</div>}
    {fatal&&<div className="failure"><h2>场景暂未启动</h2><p>{fatal}</p><a href="?lite">打开低配模式</a></div>}
    {opening&&!fatal&&<Prelude ready={ready} onStart={()=>stage.current.beginEntrance(finishOpening)} onSkip={skipOpening}/>}
    {booklet&&!fatal&&<GuideBooklet topics={guideTopics} introductory={booklet==='intro'} onDismiss={()=>setBooklet(null)}/>}
  </main>;
}
