import React, {useEffect, useRef, useState} from 'react';
import {Icon} from './Icons.jsx';
import './guide-booklet.css';

export function GuideBooklet({groups, onDismiss, introductory}) {
  const dialog = useRef(null);
  const title = useRef(null);
  const [page, setPage] = useState(0);
  const [heading, icon, actions] = groups[page];
  const hasNextPage = page < groups.length - 1;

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
      <div className="booklet-cover">
        <div className="booklet-mark" aria-hidden="true">
          <Icon name="star" size={18}/>
          <Icon name="tree" size={64}/>
        </div>
        <span lang="fr">Aurora Noël</span>
        <h2 id="guide-booklet-title" ref={title} tabIndex={-1}>使用手册</h2>
      </div>
      <div className="booklet-paper">
        <button type="button" className="booklet-close" aria-label="合上手册" onClick={onDismiss}>
          <Icon name="close" size={18}/>
        </button>
        <section className="booklet-content" aria-live="polite">
          <div key={page} className="booklet-page">
            <h3><Icon name={icon} size={23}/>{heading}</h3>
            {icon === 'hand' && <p>在画面右下角启用摄像头后即可使用。</p>}
            <dl>
              {actions.map(([action, input]) => (
                <div key={action}>
                  <dt>{action}</dt>
                  <dd>{input}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <nav className="booklet-nav" aria-label="手册翻页">
          <button type="button" className="booklet-back" disabled={page === 0}
            onClick={() => setPage(page - 1)}>‹ 上一页</button>
          <span aria-label={`第 ${page + 1} 页，共 ${groups.length} 页`}>{page + 1} / {groups.length}</span>
          <button type="button" className="booklet-next"
            onClick={hasNextPage ? () => setPage(page + 1) : onDismiss}>
            {hasNextPage ? '下一页 ›' : introductory ? '进入场景' : '返回场景'}
          </button>
        </nav>
      </div>
    </dialog>
  );
}
