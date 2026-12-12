export const WIDTH=1280, HEIGHT=800;
export const PALETTES=[
 {name:'MOSS CRYPT',subtitle:'Where the old roots remember',wall:'#355751',top:'#4f7564',floor:'#162b2a',accent:'#a6d3ac',water:'#5c8f73'},
 {name:'FLOODED ARCHIVE',subtitle:'Follow the light beneath the tide',wall:'#2b555b',top:'#447d7b',floor:'#112a31',accent:'#82dcd1',water:'#4b9d9c'},
 {name:'EMBER VAULT',subtitle:'Some maps are written in ash',wall:'#694939',top:'#9a7151',floor:'#302124',accent:'#eead76',water:'#aa6242'},
 {name:'VIOLET DEEP',subtitle:'The dark has learned your footsteps',wall:'#51465f',top:'#7c6b88',floor:'#211d30',accent:'#c9b6f1',water:'#8d70ae'},
 {name:'GILDED HEART',subtitle:'Bring the last light home',wall:'#665837',top:'#998753',floor:'#29291f',accent:'#efdc9b',water:'#b3a15c'}
];
export const DIRS=[[1,0],[0,1],[-1,0],[0,-1]];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const tileKey=(x,y)=>`${Math.floor(x)},${Math.floor(y)}`;
export function timeLabel(t){const m=Math.floor(t/60);return `${String(m).padStart(2,'0')}:${(t%60).toFixed(1).padStart(4,'0')}`;}
export function rankTitle(s){return s.depth===5&&s.mode==='victory'?'Cartographer of the Deep':s.score>1800?'Keeper of Lost Stars':'Lantern Cartographer';}
