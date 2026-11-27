"use client";
import {useEffect,useRef,useState} from "react";
type Point=[number,number];
const N=14;
const initial:Point[]=[[5,7],[4,7],[3,7]];
const dirs:Record<string,Point>={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
export default function BugHunt(){
 const [snake,setSnake]=useState<Point[]>(initial),[food,setFood]=useState<Point>([9,7]),[score,setScore]=useState(0),[best,setBest]=useState(0),[status,setStatus]=useState<"idle"|"playing"|"paused"|"over"|"won">("idle");
 const state=useRef({snake:initial,food:[9,7] as Point,dir:[1,0] as Point,next:[1,0] as Point,score:0});
 const touch=useRef<Point|null>(null);
 const board=useRef<HTMLDivElement>(null);
 useEffect(()=>{try{setBest(Number(localStorage.getItem("bugen-hunt-best"))||0)}catch{}},[]);
 useEffect(()=>{if(score>best){setBest(score);try{localStorage.setItem("bugen-hunt-best",String(score))}catch{}}},[score,best]);
 function turn(d:Point){const s=state.current;if(d[0]!==-s.dir[0]||d[1]!==-s.dir[1])s.next=d;}
 function start(){state.current={snake:initial,food:[9,7],dir:[1,0],next:[1,0],score:0};setSnake(initial);setFood([9,7]);setScore(0);setStatus("playing");board.current?.focus();}
 useEffect(()=>{if(status!=="playing")return;const id=window.setInterval(()=>{const s=state.current;s.dir=s.next;const head:Point=[s.snake[0][0]+s.dir[0],s.snake[0][1]+s.dir[1]];const eat=head[0]===s.food[0]&&head[1]===s.food[1];if(head.some(v=>v<0||v>=N)||(eat?s.snake:s.snake.slice(0,-1)).some(p=>p[0]===head[0]&&p[1]===head[1])){setStatus("over");return;}s.snake=[head,...(eat?s.snake:s.snake.slice(0,-1))];setSnake(s.snake);if(eat){s.score+=10;setScore(s.score);const free:Point[]=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!s.snake.some(p=>p[0]===x&&p[1]===y))free.push([x,y]);if(!free.length){setStatus("won");return;}s.food=free[Math.floor(Math.random()*free.length)];setFood(s.food);}},Math.max(85,180-Math.floor(score/30)*12));return()=>window.clearInterval(id)},[status,score]);
 return <section className="hunt" aria-label="Bug Hunt mini game">
 <div className="hunt-top"><div><div className="eyebrow">BUGVERSE / INTERMISSION</div><h3>Bug Hunt<span>.</span></h3><p>Don't fix bugs. Catch them.</p></div><div className="hunt-scores"><div><small>SCORE</small><strong>{score}</strong></div><div><small>BEST</small><strong>{best}</strong></div></div></div>
 <div className="hunt-board" ref={board} tabIndex={0} aria-label="Snake game. Arrow keys or WASD to steer. Space to pause." onKeyDown={e=>{const d=dirs[e.key];if(d){e.preventDefault();turn(d)}else if(e.code==="Space"){e.preventDefault();if(status==="playing")setStatus("paused");else if(status==="paused")setStatus("playing");}}} onPointerDown={e=>{touch.current=[e.clientX,e.clientY]}} onPointerUp={e=>{if(!touch.current)return;const dx=e.clientX-touch.current[0],dy=e.clientY-touch.current[1];touch.current=null;if(Math.max(Math.abs(dx),Math.abs(dy))>12)turn(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);}}>
 <svg viewBox="0 0 280 280" aria-hidden="true"><defs><pattern id="hunt-grid" width="20" height="20" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="18" height="18" rx="3" fill="#1c2118"/></pattern></defs><rect width="280" height="280" fill="url(#hunt-grid)"/><g transform={`translate(${food[0]*20+10},${food[1]*20+10})`} stroke="#ffb76b" fill="#ffb76b" strokeWidth="1.2"><ellipse rx="4" ry="6"/><path d="M-2 -5L-5 -9M2 -5L5 -9M-3 -2L-8 -4M3 -2L8 -4M-3 2L-8 5M3 2L8 5"/></g>{snake.map(([x,y],i)=><g key={i}><rect x={x*20+2} y={y*20+2} width="16" height="16" rx="5" fill={i===0?"#d9fa57":"#829c38"}/>{i===0&&<g fill="#10130a"><circle cx={x*20+7} cy={y*20+7} r="1.6"/><circle cx={x*20+13} cy={y*20+7} r="1.6"/></g>}</g>)}</svg>
 {status!=="playing"&&<div className="hunt-overlay"><strong>{status==="idle"?"Ready to hunt?":status==="paused"?"Paused":status==="won"?"You won!":"Game over"}</strong><button type="button" onClick={status==="paused"?()=>{setStatus("playing");board.current?.focus()}:start}>{status==="paused"?"Resume":status==="idle"?"Play now":"Play again"} ↗</button></div>}</div>
 <div className="hunt-bottom"><span>Arrow keys · WASD · Swipe</span><button type="button" onClick={()=>{if(status==="playing")setStatus("paused");else if(status==="paused"){setStatus("playing");board.current?.focus();}else start();}}>{status==="playing"?"Pause":status==="paused"?"Resume":"Start"}</button></div>
 <div className="hunt-controls">{([["↑",[0,-1]],["←",[-1,0]],["↓",[0,1]],["→",[1,0]]] as [string,Point][]).map(([label,d])=><button type="button" key={label} aria-label={label} onClick={()=>turn(d)}>{label}</button>)}</div>
 </section>;
}
