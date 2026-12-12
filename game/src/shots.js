import {createRun,loadDepth} from './state.js';
import {breadthFirst,shortestPath} from './pathfind.js';
import {revealFog} from './fog-map.js';
export function applyShot(name){const depth=name==='2-deep'?4:name==='1-cover'?2:1,s=createRun(name==='1-cover'?731230:731209);loadDepth(s,depth);s.mode=name==='4-title'?'title':name==='3-gate'?'complete':'playing';s.time=depth===4?487.3:depth===2?142.7:216.4;s.steps=depth===4?937:286;s.shards=depth===4?23:8;s.score=depth===4?4510:1550;s.oil=depth===4?57:76;s.stamina=82;s.clock=11.5;s.chalk=6;s.keys=name==='3-gate'?s.maze.requiredKeys:0;
 // Reveal connected charted territory from a real BFS traversal, then stand near the beacon.
 const {queue}=breadthFirst(s.maze,s.maze.start);const fraction=depth===4?.77:.54;for(const n of queue.slice(0,Math.floor(queue.length*fraction))){s.explored[n]=1;for(const off of [-1,1,-s.maze.w,s.maze.w])if(n+off>=0&&n+off<s.explored.length)s.explored[n+off]=1;}
 const route=shortestPath(s.maze,s.maze.start,s.maze.exit);const p=route[Math.max(0,route.length-(name==='3-gate'?1:10))]||s.maze.start;s.player={...p,vx:0,vy:0,facing:0};
 // Walked route memory is visible on the atlas, and the gate has been sighted.
 for(const a of route.slice(-15))s.explored[Math.floor(a.y)*s.maze.w+Math.floor(a.x)]=1;s.exitSeen=true;s.explored[Math.floor(s.maze.exit.y)*s.maze.w+Math.floor(s.maze.exit.x)]=1;
 const near=breadthFirst(s.maze,s.player).queue;function point(i){const n=near[Math.min(i,near.length-1)];return {x:n%s.maze.w+.5,y:Math.floor(n/s.maze.w)+.5};}
 s.maze.guardians[0]={...s.maze.guardians[0],...point(1),alert:true};s.maze.items.push({...point(2),type:'shard',taken:false},{...point(6),type:'oil',taken:false},{...point(8),type:'key',taken:false});s.markers=[point(1),point(3),point(5)];s.path=shortestPath(s.maze,s.player,point(12));if(depth===4){s.flare=1.8;s.maze.guardians[0].fear=0;}if(name==='3-gate')for(const i of s.maze.items)if(i.type==='key')i.taken=true;s.gateOpen=name==='3-gate';s.notice=name==='2-deep'?'Keeper alerted — flare, then break its line of sight.':'The exit beacon is close. Find the brass key.';s.noticeTime=20;revealFog(s);return s;}
