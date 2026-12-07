import React, {useImperativeHandle, useRef, useState} from 'react';
import './wish-gifts.css';

const wishes = [
  '愿你在圣诞假期，读到一本舍不得合上的书。',
  '愿你解出那道难题，也记得看看窗外的星星。',
  '这学期辛苦啦。今晚的礼物，是一次安心的好梦。',
  '愿新的一年，你在举手之前，多相信自己一点。',
  '愿你的草稿纸，装得下算式，也装得下奇思妙想。',
  '愿你的圣诞心愿，有一个可以一起分享的同桌。',
  '愿每一次写错的答案，都带你离懂得更近一点。',
  '愿你在这个冬天，有热可可，有好友，有好奇心。',
  '愿你合上课本时，还能听见喜欢的那首歌。',
  '这颗圣诞星送给你，也送给今天勇敢提问的你。',
  '愿你慢慢找到自己的节奏，像雪花一样自在。',
  '愿下次翻开笔记，你会发现自己已经走了很远。',
  'May your Christmas break be full of good books and late breakfasts.',
  'Stay curious. The best part of a lesson can be your next question.',
  'May you find a friend who saves you a seat.',
  'This Christmas, give yourself permission to be a beginner.',
  'May your pencil sketch a dream in the margin.',
  'Here’s to small wins, warm mittens, and a fresh page.',
  'May your next bright idea arrive like the first snow.',
  'Merry Christmas. You have earned a little time to rest.',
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
      const gift = {id:++sequence.current, text:nextWish(deck.current),
        hue:['#943d49','#306556','#345b76'][Math.floor(Math.random()*3)],
        tilt:(Math.random()-.5)*42, height:48+Math.random()*23};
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
      style={{'--x':gift.x,'--height':gift.height+'%','--tilt':gift.tilt+'deg','--wrap':gift.hue}}
      onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==='wish-lifetime')
        setGifts(current=>current.filter(item=>item.id!==gift.id));}}>
      <div className="wish-fall">
        <div className="wish-box-body" aria-hidden="true"/>
        <div className="wish-box-lid" aria-hidden="true"><i/><i/></div>
        <div className="wish-paper" lang={/^[A-Za-z]/.test(gift.text)?'en':'zh-CN'}>
          <span aria-hidden="true">✧</span>{gift.text}
        </div>
      </div>
    </div>)}
  </div>;
}
