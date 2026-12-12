import {clamp,distance,tileKey} from './config.js';
import {passable} from './pathfind.js';
export function canStand(maze,x,y,r=.23){return [[-r,-r],[r,-r],[-r,r],[r,r]].every(([dx,dy])=>passable(maze,Math.floor(x+dx),Math.floor(y+dy)));}
export function moveBody(maze,body,dx,dy){let moved=false;for(const axis of ['x','y']){const amount=axis==='x'?dx:dy;if(!amount)continue;const x=body.x+(axis==='x'?amount:0),y=body.y+(axis==='y'?amount:0);if(canStand(maze,x,y)){body[axis]+=amount;moved=true;}else{ // Gentle centering lets a held direction slide around a corridor corner.
 const other=axis==='x'?'y':'x',center=Math.floor(body[other])+.5,diff=center-body[other];if(Math.abs(diff)<.32){const shift=clamp(diff,-Math.abs(amount),Math.abs(amount));const sx=body.x+(other==='x'?shift:0),sy=body.y+(other==='y'?shift:0);if(canStand(maze,sx,sy)){body[other]+=shift;moved=true;}}
 }}return moved;}
export function updatePlayer(s,input,dt,audio){const p=s.player;if(s.stun>0)return;let dx=(input.has('d')||input.has('arrowright')?1:0)-(input.has('a')||input.has('arrowleft')?1:0),dy=(input.has('s')||input.has('arrowdown')?1:0)-(input.has('w')||input.has('arrowup')?1:0);if(dx||dy)s.path=[];else if(s.path.length){const target=s.path[0],d=distance(p,target);if(d<.07){p.x=target.x;p.y=target.y;s.path.shift();}else{dx=(target.x-p.x)/d;dy=(target.y-p.y)/d;}}
 const len=Math.hypot(dx,dy);if(len){dx/=len;dy/=len;p.facing=Math.atan2(dy,dx);}const sprint=len&&input.has('shift')&&s.stamina>1,speed=sprint?5.4:3.05;
 s.stamina=clamp(s.stamina+(sprint?-24:18)*dt,0,100);s.oil=Math.max(0,s.oil-dt*(sprint?.29:.115));const acc=1-Math.exp(-24*dt);p.vx+=(dx*speed-p.vx)*acc;p.vy+=(dy*speed-p.vy)*acc;
 const old={x:p.x,y:p.y},before=tileKey(p.x,p.y);const moved=moveBody(s.maze,p,p.vx*dt,p.vy*dt);if(tileKey(p.x,p.y)!==before){s.steps++;audio.play('step');}if(len&&!moved&&s.clock-(s.lastBump||0)>.4){audio.play('bump');s.lastBump=s.clock;}if(distance(old,p)<.0001&&!len){p.vx=0;p.vy=0;}
}
