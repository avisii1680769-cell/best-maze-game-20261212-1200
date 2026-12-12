import {createRun,loadDepth,mapPercent} from './state.js';
import {AtlasAudio} from './audio.js';
import {bindInput} from './input.js';
import {updatePlayer} from './player.js';
import {updateGuardians} from './guardians.js';
import {takeNearbyItems,updateTraps,checkExit} from './items.js';
import {revealFog} from './fog-map.js';
import {updateEffects} from './effects.js';
import {drawMaze} from './render-maze.js';
import {drawHud,drawOverlay} from './render-hud.js';
import {applyShot} from './shots.js';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),params=new URLSearchParams(location.search),shot=params.get('shot');let state=shot?applyShot(shot):createRun(Number(params.get('seed'))||731209);const audio=new AtlasAudio();let previousMode='playing';
const actions={pause(){if(state.mode==='playing'){state.mode='paused';}else if(state.mode==='paused')state.mode='playing';},help(){if(state.mode==='help')state.mode=previousMode;else{previousMode=state.mode;state.mode='help';}},restart(){loadDepth(state,state.depth);state.mode='playing';},confirm(){if(state.mode==='title')state.mode='playing';else if(state.mode==='complete'){loadDepth(state,state.depth+1);state.mode='playing';}else if(state.mode==='victory'||state.mode==='gameover'){state=createRun(state.seed);state.mode='playing';}else if(state.mode==='help')state.mode=previousMode;else if(state.mode==='paused')state.mode='playing';}};
const held=bindInput(canvas,()=>state,audio,actions);
function update(dt){const s=state;s.clock+=dt;updateEffects(s,dt);if(s.mode!=='playing')return;s.time+=dt;s.flareCooldown=Math.max(0,s.flareCooldown-dt);updatePlayer(s,held,dt,audio);takeNearbyItems(s,audio);updateGuardians(s,dt,audio);updateTraps(s,audio);revealFog(s);checkExit(s,audio);}
function render(){ctx.fillStyle='#09171c';ctx.fillRect(0,0,1280,800);drawMaze(ctx,state);drawHud(ctx,state,audio);drawOverlay(ctx,state,audio);}
let last=0;function frame(now){const dt=Math.min(.04,(now-last)/1000||1/60);last=now;if(!shot)update(dt);else if(state.mode==='title')state.clock+=dt;render();requestAnimationFrame(frame);}revealFog(state);requestAnimationFrame(frame);
window.advanceTime=ms=>{for(let i=0,n=Math.max(1,Math.round(ms/(1000/60)));i<n;i++)update(1/60);render();};
window.render_game_to_text=()=>JSON.stringify({coordinates:'tile units; origin top-left; +x right, +y down',mode:state.mode,depth:state.depth,player:state.player,time:state.time,steps:state.steps,oil:state.oil,stamina:state.stamina,keys:state.keys,requiredKeys:state.maze.requiredKeys,shards:state.shards,score:state.score,mapPercent:mapPercent(state),path:state.path,markers:state.markers,chalk:state.chalk,flare:state.flare,muted:audio.muted,exit:state.maze.exit,guardians:state.maze.guardians.map(g=>({x:g.x,y:g.y,alert:g.alert,fear:g.fear})),notice:state.notice});
// Explicit local inspection surface for reproducible integration testing, with production simulation.
window.atlas={get state(){return state;},audio,actions,reset(depth=1){state=createRun(731209);loadDepth(state,depth);state.mode='playing';revealFog(state);},render,step:update};
