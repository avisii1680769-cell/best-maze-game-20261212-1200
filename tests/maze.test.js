import assert from 'node:assert/strict';
import {generateMaze} from '../game/src/maze-gen.js';
import {breadthFirst,shortestPath} from '../game/src/pathfind.js';
for(let depth=1;depth<=5;depth++)for(let seed=1;seed<=30;seed++){
 const a=generateMaze(depth,seed),b=generateMaze(depth,seed);
 assert.deepEqual(a,b,'seed determinism');const {queue}=breadthFirst(a,a.start);
 assert.equal(queue.length,a.grid.reduce((n,v)=>n+(v===0),0),'all corridors connected');
 assert.ok(shortestPath(a,a.start,a.exit).length>20,'exit reachable and distant');
 assert.equal(a.items.filter(i=>i.type==='key').length,depth>=3?2:1);
 for(const i of [...a.items,...a.traps,...a.guardians])assert.equal(a.grid[Math.floor(i.y)*a.w+Math.floor(i.x)],0,'entity on floor');
}
console.log('150 generated mazes: deterministic, connected, reachable keys/exit, valid entities.');
