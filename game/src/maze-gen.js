import {DIRS} from './config.js';
import {seededRandom,shuffled} from './rng.js';
import {breadthFirst,passable} from './pathfind.js';
export function generateMaze(depth,seed){
 const cellsW=15+(depth-1)*2,cellsH=11+(depth-1)*2,w=cellsW*2+1,h=cellsH*2+1;
 const grid=new Uint8Array(w*h).fill(1),rng=seededRandom(seed+depth*971),stack=[[1,1]];grid[w+1]=0;
 while(stack.length){const [x,y]=stack[stack.length-1];const options=shuffled(DIRS,rng).filter(([dx,dy])=>x+dx*2>0&&x+dx*2<w-1&&y+dy*2>0&&y+dy*2<h-1&&grid[(y+dy*2)*w+x+dx*2]);if(!options.length){stack.pop();continue;}const [dx,dy]=options[0];grid[(y+dy)*w+x+dx]=0;grid[(y+dy*2)*w+x+dx*2]=0;stack.push([x+dx*2,y+dy*2]);}
 // Punch selective loops through dead ends: decisions survive, blind backtracking shrinks.
 const maze={w,h,grid,start:{x:1.5,y:1.5}};
 for(let y=1;y<h-1;y+=2)for(let x=1;x<w-1;x+=2){const walls=DIRS.filter(([dx,dy])=>grid[(y+dy)*w+x+dx]);if(walls.length===3&&rng()<.44){const choices=walls.filter(([dx,dy])=>x+dx*2>0&&y+dy*2>0&&x+dx*2<w-1&&y+dy*2<h-1);if(choices.length){const [dx,dy]=choices[Math.floor(rng()*choices.length)];grid[(y+dy)*w+x+dx]=0;}}}
 const {queue}=breadthFirst(maze,maze.start);const end=queue[queue.length-1];maze.exit={x:end%w+.5,y:Math.floor(end/w)+.5};
 const candidates=shuffled(queue.filter((n,i)=>i>queue.length*.18&&n!==end&&n%w%2===1&&Math.floor(n/w)%2===1),rng);
 const occupied=new Set([end,w+1]);const items=[];
 const place=(type,count,pool=candidates)=>{for(const n of pool){if(count<=0)break;if(occupied.has(n))continue;occupied.add(n);items.push({type,x:n%w+.5,y:Math.floor(n/w)+.5,taken:false});count--;}};
 const dead=candidates.filter(n=>DIRS.filter(([dx,dy])=>passable(maze,n%w+dx,Math.floor(n/w)+dy)).length===1);
 place('key',depth>=3?2:1,candidates.filter(n=>queue.indexOf(n)>queue.length*.4));place('oil',9+depth);place('shard',12+depth*3,[...dead,...candidates]);place('sign',3);place('chalk',3);
 const traps=[];for(const n of candidates){if(traps.length>=depth+3)break;if(!occupied.has(n)){occupied.add(n);traps.push({x:n%w+.5,y:Math.floor(n/w)+.5,phase:rng()*4});}}
 const guardians=[];for(const n of candidates){if(guardians.length>=depth+1)break;if(!occupied.has(n)&&Math.hypot(n%w-1,Math.floor(n/w)-1)>8){occupied.add(n);guardians.push({x:n%w+.5,y:Math.floor(n/w)+.5,home:{x:n%w+.5,y:Math.floor(n/w)+.5},path:[],alert:false,fear:0,repath:0,patrolIndex:0});}}
 return {...maze,items,traps,guardians,requiredKeys:depth>=3?2:1,corridors:queue.length};
}
