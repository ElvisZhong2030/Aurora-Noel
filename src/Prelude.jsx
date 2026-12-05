import React, {useEffect, useRef, useState} from 'react';
import './prelude.css';

export function Prelude({onEnter}) {
  const dialog = useRef(null);
  const enterButton = useRef(null);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    enterButton.current.focus({preventScroll:true});
    return () => element.close();
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(onEnter, 650);
    return () => clearTimeout(timer);
  }, [leaving, onEnter]);
  function enter() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) onEnter();
    else setLeaving(true);
  }
  return <dialog ref={dialog} className={'prelude'+(leaving?' leaving':'')} aria-labelledby="opening-title"
    onCancel={e=>{e.preventDefault();onEnter();}}>
    <div className="opening-matte" aria-hidden="true"/>
    <div className="opening-rail" aria-hidden="true"><span>✦</span></div>
    <button className="opening-skip" onClick={onEnter}>跳过开场 <span aria-hidden="true">↗</span></button>
    <div className="opening-titleblock">
      <p className="opening-kicker"><i aria-hidden="true"/> 极光圣诞夜</p>
      <h2 id="opening-title" lang="en">Aurora <em>Noël</em></h2>
      <p className="opening-hint">按住圣诞树，让星光在眼前散开。</p>
      <button ref={enterButton} className="opening-enter" onClick={enter}>进入冬夜 <span aria-hidden="true">⟶</span></button>
    </div>
  </dialog>;
}
