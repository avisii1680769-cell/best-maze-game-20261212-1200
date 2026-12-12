import {DIRS} from './config.js';
export function passable(maze,x,y){return x>=0&&y>=0&&x<maze.w&&y<maze.h&&maze.grid[y*maze.w+x]===0;}
export function breadthFirst(maze,start,known=null){
 const origin=Math.floor(start.y)*maze.w+Math.floor(start.x), queue=[origin], parents=new Map([[origin,-1]]);
 for(let i=0;i<queue.length;i++){const p=queue[i],x=p%maze.w,y=Math.floor(p/maze.w);for(const [dx,dy] of DIRS){const nx=x+dx,ny=y+dy,n=ny*maze.w+nx;if(passable(maze,nx,ny)&&!parents.has(n)&&(!known||known[n])){parents.set(n,p);queue.push(n);}}}
 return {queue,parents};
}
export function shortestPath(maze,start,end,known=null){const {parents}=breadthFirst(maze,start,known),target=Math.floor(end.y)*maze.w+Math.floor(end.x);if(!parents.has(target))return [];const path=[];let n=target;while(parents.get(n)!==-1){path.push({x:n%maze.w+.5,y:Math.floor(n/maze.w)+.5});n=parents.get(n);}return path.reverse();}
export function lineOfSight(maze,a,b){const d=Math.hypot(a.x-b.x,a.y-b.y);for(let k=0;k<=d*5;k++){const t=k/Math.max(1,d*5);if(!passable(maze,Math.floor(a.x+(b.x-a.x)*t),Math.floor(a.y+(b.y-a.y)*t)))return false;}return true;}
