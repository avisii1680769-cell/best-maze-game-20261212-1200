import {distance} from './config.js';
import {shortestPath,lineOfSight,breadthFirst} from './pathfind.js';
import {moveBody} from './player.js';
import {hurtPlayer} from './items.js';
export function updateGuardians(s,dt,audio){for(const g of s.maze.guardians){g.fear=Math.max(0,g.fear-dt);g.repath-=dt;const sees=g.fear<=0&&distance(g,s.player)<7.5&&lineOfSight(s.maze,g,s.player);if(sees&&!g.alert)audio.play('alert');g.alert=sees;if(g.repath<=0){g.repath=sees?.35:1.7;let target;if(g.fear>0){const {queue}=breadthFirst(s.maze,g);const candidates=queue.slice(0,Math.min(90,queue.length));let far=-1;for(const n of candidates){const t={x:n%s.maze.w+.5,y:Math.floor(n/s.maze.w)+.5},d=distance(t,s.player);if(d>far){far=d;target=t;}}}else if(sees)target=s.player;else{const {queue}=breadthFirst(s.maze,g.home);const n=queue[8+(g.patrolIndex++*17)%Math.min(65,queue.length-8)];target={x:n%s.maze.w+.5,y:Math.floor(n/s.maze.w)+.5};}g.path=shortestPath(s.maze,g,target);}
 if(g.path.length){const t=g.path[0],d=distance(g,t),speed=(g.fear>0?2.7:g.alert?1.7+s.depth*.17:1.05+s.depth*.08)*dt;if(d<speed+.025){g.x=t.x;g.y=t.y;g.path.shift();}else moveBody(s.maze,g,(t.x-g.x)/d*speed,(t.y-g.y)/d*speed);}
 if(distance(g,s.player)<.57&&g.fear<=0){if(s.oil<=0)hurtPlayer(s,'guardian',audio);else hurtPlayer(s,g,audio);}
}}
