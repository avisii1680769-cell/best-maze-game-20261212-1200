// Local analytic particles: no textures, assets, random browser state or external renderer.
export function burst(s,x,y,color,count=14){for(let i=0;i<count;i++){const a=i/count*Math.PI*2+s.clock,v=.8+(i%4)*.35;s.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.6+(i%3)*.15,max:1,color});}}
export function updateEffects(s,dt){s.trauma=Math.max(0,s.trauma-dt*1.5);s.hitTint=Math.max(0,s.hitTint-dt);s.flare=Math.max(0,s.flare-dt);s.invincible=Math.max(0,s.invincible-dt);s.stun=Math.max(0,s.stun-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);s.particles=s.particles.filter(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=dt*.3;return p.life>0;});}
export function notify(s,text){s.notice=text;s.noticeTime=3.5;}
