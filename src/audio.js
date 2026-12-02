const songs = [
  {name:'极夜序曲', english:'Arctic Nocturne', bpm:72, bass:[50,46,53,48], tune:[74,0,77,76,72,0,69,72,70,0,74,77,81,0,77,74,77,0,81,79,76,0,72,69,72,0,76,74,69,0,67,0]},
  {name:'落雪回声', english:'Snowfall Echoes', bpm:62, bass:[48,53,45,43], tune:[72,76,79,0,76,0,74,72,77,0,81,79,77,0,76,72,69,72,76,0,79,0,76,72,71,74,79,0,74,0,71,0]},
];
const hz = midi => 440 * 2 ** ((midi-69)/12);
export function createMusic(notify){
  let ctx,analyser,gain,freq,loop,external,source,idx=0,playing=false,request=0,offset=0,started=0,title=songs[0],level=0;
  const buffers=new Map();
  const send=()=>notify({playing,title:title.name,english:title.english});
  function init(){
    if(ctx)return;
    ctx=new AudioContext();analyser=ctx.createAnalyser();analyser.fftSize=512;analyser.smoothingTimeConstant=.72;
    freq=new Uint8Array(analyser.frequencyBinCount);gain=ctx.createGain();gain.gain.value=.52;
    gain.connect(analyser);analyser.connect(ctx.destination);
  }
  function buffer(){
    if(buffers.has(idx))return buffers.get(idx);
    const song=songs[idx],step=30/song.bpm,rate=24000,length=Math.round(64*step*rate);
    const b=ctx.createBuffer(2,length,rate);
    for(let ch=0;ch<2;ch++){
      const out=b.getChannelData(ch);
      const note=(t,n,amp,tail,bell)=>{
        const f=hz(n),begin=Math.floor(t*rate),dt=1/rate;
        for(let j=0;j<tail*rate;j++){
          const sec=j*dt,s=2*Math.PI*f*sec;
          const env=(1-Math.exp(-sec*(bell?80:4)))*Math.exp(-sec*(bell?2.3:.95)) * Math.min(1,(tail-sec)*12);
          const tone=Math.sin(s)+.32*Math.sin(s*2.001+ch*.09)*Math.exp(-sec*1.5)+.12*Math.sin(s*(bell?3.997:3));
          out[(begin+j)%length]+=amp*env*tone;
        }
      };
      for(let i=0;i<64;i++){
        const n=song.tune[i%32],t=i*step;
        if(n) {note(t,n+(i>=32&&i%8===4?12:0),.185,2.8,true);note(t+step*.76+ch*.028,n,.042,2.5,true);}
        if(i%8===0){const bass=song.bass[Math.floor(i/8)%4];note(t,bass,.11,4.2,false);note(t+step,bass+7,.064,3.5,false);}
      }
    }
    buffers.set(idx,b);return b;
  }
  function silence(reset=false){
    if(loop){offset=(offset+ctx.currentTime-started)%loop.buffer.duration;loop.stop();loop.disconnect();loop=null;}
    if(external)external.pause();playing=false;if(reset)offset=0;
  }
  function dropExternal(){if(external){external.onerror=null;external.pause();external.removeAttribute('src');external.load();source?.disconnect();source=null;external=null;}}
  async function local(){
    init();await ctx.resume();loop=ctx.createBufferSource();loop.buffer=buffer();loop.loop=true;loop.connect(gain);loop.start(0,offset);started=ctx.currentTime;playing=true;title=songs[idx];send();
  }
  async function playLocal(){request++;silence(true);dropExternal();await local();}
  async function fallback(ticket){if(ticket!==request||!external)return;await playLocal();}
  return {
    async toggle(){init();if(playing){silence();send();return;}await ctx.resume();if(external){try{await external.play();playing=true;send();}catch{await fallback(request);}}else await local();},
    async next(){idx=(idx+1)%songs.length;await playLocal();},
    async url(value){
      const link=new URL(value);if(!['http:','https:'].includes(link.protocol))throw Error('请输入 HTTP 或 HTTPS 音频地址');
      init();await ctx.resume();silence(true);dropExternal();const ticket=++request;
      const media=new Audio();external=media;media.crossOrigin='anonymous';media.loop=true;media.src=link.href;
      source=ctx.createMediaElementSource(media);source.connect(gain);title={name:'外链音乐',english:link.hostname};
      media.onerror=()=>{fallback(ticket).catch(()=>{});};
      let timer;
      try{await Promise.race([media.play(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('连接超时')),8500);})]);if(ticket===request){playing=true;send();}}
      catch{await fallback(ticket);return false;}finally{clearTimeout(timer);}return ticket===request;
    },
    sample(){if(!analyser||!playing){level*=.91;return level;}analyser.getByteFrequencyData(freq);let sum=0;for(let i=1;i<35;i++)sum+=freq[i];level+=.18*(Math.min(1,sum/34/135)-level);return level;},
    dispose(){request++;silence(true);dropExternal();ctx?.close();}
  };
}
