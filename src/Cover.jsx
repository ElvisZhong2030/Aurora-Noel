import React,{useEffect,useRef} from 'react';
export function Cover(){
  const ref=useRef();
  useEffect(()=>{const c=ref.current.getContext('2d'),s=180;let seed=1207;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const bg=c.createLinearGradient(0,0,s,s);bg.addColorStop(0,'#040f19');bg.addColorStop(.6,'#1c454b');bg.addColorStop(1,'#879ba3');c.fillStyle=bg;c.fillRect(0,0,s,s);
    for(let i=0;i<180;i++){c.fillStyle='rgba(219,233,223,'+(random()*.8)+')';c.fillRect(random()*s,random()*s,1.4,1.4);}
    for(let x=0;x<s;x+=1.3){const y=60+Math.sin(x*.045)*14-x*.15;const g=c.createLinearGradient(0,y-58,0,y+8);g.addColorStop(0,'#69eab000');g.addColorStop(.85,'#69eab04a');g.addColorStop(1,'#69eab000');c.fillStyle=g;c.fillRect(x,y-56,1.5,65);}
    for(let i=0;i<3;i++){c.fillStyle=['#617e85','#35535d','#122c36'][i];c.beginPath();c.moveTo(0,s);for(let x=0;x<=s;x+=2)c.lineTo(x,110+i*16+Math.cos(x*.044+i*2)*13+Math.sin(x*.069)*7+random()*3);c.lineTo(s,s);c.fill();}
    c.strokeStyle='#b99c64';c.lineWidth=.7;c.strokeRect(8,8,164,164);
    c.font='italic 18px Georgia';c.fillStyle='#f0e6cf';c.fillText('Nocturne',17,153);
  },[]);
  return <canvas ref={ref} width="180" height="180" className="cover" aria-hidden="true"/>;
}
