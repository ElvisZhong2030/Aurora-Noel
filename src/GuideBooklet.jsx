import React, {useEffect, useRef} from 'react';
import {Icon} from './Icons.jsx';
import './guide-booklet.css';

export function GuideBooklet({topics, onDismiss, introductory}) {
  const dialog = useRef(null);
  const title = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    title.current.focus();
    return () => element.close();
  }, []);

  return (
    <dialog className="guide-booklet" ref={dialog} aria-labelledby="guide-booklet-title"
      onCancel={event => {
        event.preventDefault();
        onDismiss();
      }}>
      <div className="booklet-paper">
        <button type="button" className="booklet-close" aria-label="合上手册" onClick={onDismiss}>
          <Icon name="close" size={18}/>
        </button>
        <div className="booklet-heading">
          <div className="booklet-brand">
            <Icon name="star" size={14}/>
            <span lang="fr">Aurora Noël</span>
          </div>
          <h2 id="guide-booklet-title" ref={title} tabIndex={-1}>使用手册</h2>
        </div>
        <div className="booklet-topics">
          {topics.map(({title: heading, icon, pointer, gesture}) => (
            <section className="booklet-topic" key={heading}>
              <h3><span><Icon name={icon} size={18}/></span>{heading}</h3>
              <dl>
                <div>
                  <dt>鼠标 / 触屏</dt>
                  <dd>{pointer.map(([, instruction]) => instruction).join('，')}</dd>
                </div>
                {gesture&&<div><dt>手势</dt><dd>{gesture[1]}</dd></div>}
              </dl>
            </section>
          ))}
        </div>
        <div className="booklet-actions">
          <p><Icon name="camera" size={15}/>在右下角启用摄像头，即可使用手势。</p>
          <button type="button" className="booklet-continue" onClick={onDismiss}>
            {introductory ? '进入场景' : '返回场景'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
