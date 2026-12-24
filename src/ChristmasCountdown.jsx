import React, {useEffect, useState} from 'react';
import {isChristmasDay} from './christmas-date.js';

function remaining() {
  const now = new Date();
  if (isChristmasDay(now)) return null;
  const year = now.getFullYear() + Number(now.getMonth() === 11 && now.getDate() > 25);
  const seconds = Math.ceil((new Date(year, 11, 25) - now) / 1000);
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
}

export function ChristmasCountdown() {
  const [values, setValues] = useState(remaining);
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      setValues(remaining());
      if (!document.hidden) timer = setTimeout(refresh, 1000 - Date.now() % 1000);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', refresh); };
  }, []);
  return <aside className="christmas-clock" aria-label="圣诞倒计时">
    <div className="clock-caption">{values ? '距离圣诞节' : '圣诞快乐'}</div>
    <div className="clock-values" role="timer" aria-live="off">
      {(values ?? [0, 0, 0, 0]).map((value, i) => <div key={i}>
        <strong>{String(value).padStart(2, '0')}</strong><small>{['天','时','分','秒'][i]}</small>
      </div>)}
    </div>
  </aside>;
}
