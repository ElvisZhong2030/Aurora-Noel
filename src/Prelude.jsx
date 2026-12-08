import React, {useEffect, useRef, useState} from 'react';
import './prelude.css';

export function Prelude({ready,onStart,onSkip}) {
  const dialog=useRef(null);
  const [opened,setOpened]=useState(false);
  useEffect(()=>{
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  function open(){
    if(opened||!ready)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){onSkip();return;}
    setOpened(true);
    onStart();
  }
  return <dialog ref={dialog} className={'prelude'+(opened?' unsealed':'')} aria-label="圣诞来信"
    onCancel={e=>{e.preventDefault();onSkip();}}>
    <div className="letter-night" aria-hidden="true"/>
    <div className="letter-desk">
      <button className="envelope" aria-label="拆开信封" aria-disabled={!ready||opened} onClick={open}>
        <span className="letter-card"><em lang="en">Merry Christmas</em><span>愿今夜的星光，落在你身旁</span></span>
        <span className="envelope-pocket" aria-hidden="true"/>
        <span className="envelope-lid" aria-hidden="true"/>
        <span className="envelope-seal" aria-hidden="true">✵</span>
        <span className="envelope-address" aria-hidden="true"><i lang="en">For you</i><small>亲启</small></span>
      </button>
      <div className="letter-caption"><span lang="en">Aurora Noël</span><p>{ready?'轻点火漆，拆开圣诞来信':'正在点亮星光…'}</p></div>
    </div>
    <button className="opening-skip" onClick={onSkip}>跳过开场 <span aria-hidden="true">↗</span></button>
  </dialog>;
}
