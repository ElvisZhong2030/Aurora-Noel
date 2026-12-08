import React, {useImperativeHandle, useRef, useState} from 'react';
import './wish-gifts.css';

const wishes = [
  '圣诞快乐，愿你和家人平安喜乐。',
  '愿平安夜的钟声，为你捎来远方的问候。',
  '祝你圣诞快乐，新年如意！',
  '愿这个圣诞，有人陪你吃一顿热腾腾的团圆饭。',
  '愿圣诞树下，有一份让你会心一笑的礼物。',
  '祝你和挚爱的人，共度一个温暖的平安夜。',
  '愿今夜的星光照亮归途，家里的灯正为你亮着。',
  '圣诞快乐！愿你许下的心愿，在来年一一实现。',
  '送你一声圣诞问候，愿你岁岁安康。',
  '愿圣诞的欢笑，常伴你和你牵挂的人。',
  '无论相隔多远，都祝你有个美好的圣诞节。',
  '愿这个圣诞留给你一段值得珍藏的回忆。',
  'Merry Christmas to you and your family!',
  'Wishing you a peaceful Christmas Eve.',
  'May your home be filled with love and laughter this Christmas.',
  'Merry Christmas and a Happy New Year!',
  'Sending you a warm Christmas hug from afar.',
  'May you spend Christmas with the people you love.',
  'Wishing you good health and happiness this Christmas.',
  'May the joy of Christmas stay with you all year.',
];

function nextWish(deck) {
  if (!deck.cards.length) {
    deck.cards = [...wishes];
    for (let i = deck.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck.cards[i], deck.cards[j]] = [deck.cards[j], deck.cards[i]];
    }
    if (deck.cards.at(-1) === deck.last) deck.cards.reverse();
  }
  return deck.last = deck.cards.pop();
}

export function WishGifts({ref}) {
  const [gifts,setGifts] = useState([]);
  const sequence = useRef(0), deck = useRef({cards:[],last:null});
  useImperativeHandle(ref, () => ({
    drop() {
      const depth = Math.random();
      const gift = {id:++sequence.current, text:nextWish(deck.current),
        hue:['#943d49','#306556','#345b76'][Math.floor(Math.random()*3)],
        height:84+depth*5.5, scale:.8+depth*.24,
        drift:(Math.random()-.5)*105, yaw:-32+Math.random()*17,
        tilt:(Math.random()-.5)*44, spin:(Math.random()-.5)*80,
        fallMs:570+Math.round(depth*55+Math.random()*60)};
      // Choose the emptiest of several random landing spots on a busy scene.
      const spots = Array.from({length:8},()=>Math.random());
      setGifts(previous => {
        const room = x => Math.min(1,...previous.map(other=>Math.abs(other.x-x)));
        const x = spots.reduce((best,s)=>room(s)>room(best)?s:best);
        return [...previous.slice(-9),{...gift,x}];
      });
    },
  }), []);
  return <div className="wish-sky" aria-live="polite" aria-relevant="additions">
    {gifts.map(gift=><div key={gift.id} className="wish-drop"
      style={{'--x':gift.x,'--height':gift.height+'%', '--fall-distance':gift.height+'dvh',
        '--tilt':gift.tilt+'deg','--yaw':gift.yaw+'deg','--spin':gift.spin+'deg',
        '--drift':gift.drift+'px','--scale':gift.scale,'--fall':gift.fallMs+'ms','--wrap':gift.hue}}
      onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==='wish-lifetime')
        setGifts(current=>current.filter(item=>item.id!==gift.id));}}>
      <div className="wish-shadow" aria-hidden="true"/>
      <div className="wish-size" aria-hidden="true"><div className="wish-drift"><div className="wish-fall">
        <div className="wish-parcel">
          <div className="wish-face front"/><div className="wish-face side"/>
          <div className="wish-face reverse"/><div className="wish-face left"/>
          <div className="wish-interior"/>
          <div className="wish-lid"><div className="wish-lid-top"><i/><i/></div><div className="wish-lid-front"/><div className="wish-lid-side"/></div>
        </div>
      </div></div></div>
      <div className="wish-paper" lang={/^[A-Za-z]/.test(gift.text)?'en':'zh-CN'}>
          <span aria-hidden="true">✧</span>{gift.text}
      </div>
    </div>)}
  </div>;
}
