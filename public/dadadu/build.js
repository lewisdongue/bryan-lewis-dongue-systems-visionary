(function(){
var box=document.getElementById('campus'),v=document.getElementById('bv');if(!box||!v)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cap=document.getElementById('bcap'),snd=document.getElementById('bsnd'),rep=document.getElementById('brep'),bar=document.getElementById('bbar'),hero=box.parentNode;
var steps=[[0,'Drawing the paths'],[3,'Raising the buildings'],[6.8,'Weaving the nest'],[10.6,'The eagle lands'],[14.6,'Ready. Leave the nest.']],cur=-1;
v.src=innerWidth<700?'/dadadu/img/build_m.mp4':'/dadadu/img/build.mp4';
function say(i){if(i===cur)return;cur=i;cap.classList.add('sw');setTimeout(function(){cap.textContent=steps[i][1];cap.classList.remove('sw')},cur<1?0:250)}
function start(){v.hidden=cap.hidden=snd.hidden=bar.hidden=false;rep.hidden=true;hero.classList.add('building');cur=-1;say(0);v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){v.hidden=cap.hidden=snd.hidden=bar.hidden=true;hero.classList.remove('building')});wait()});sync()}
function sync(){snd.classList.toggle('live',!v.muted);snd.setAttribute('aria-label',v.muted?'Turn sound on':'Turn sound off')}
var ev=['pointerdown','touchstart','keydown','click'];
function wake(e){if(e&&e.target&&e.target.closest&&e.target.closest('#bsnd'))return;stop();if(v.muted&&!v.ended){v.muted=false;sync()}}
function wait(){ev.forEach(function(n){addEventListener(n,wake,{passive:true,capture:true})})}
function stop(){ev.forEach(function(n){removeEventListener(n,wake,{capture:true})})}
v.addEventListener('timeupdate',function(){var t=v.currentTime,i=0;for(var k=0;k<steps.length;k++)if(t>=steps[k][0])i=k;say(i);bar.style.width=(t/(v.duration||20)*100)+'%'});
v.addEventListener('ended',function(){hero.classList.remove('building');bar.hidden=true;rep.hidden=false;setTimeout(function(){cap.classList.add('sw')},2500)});
snd.addEventListener('click',function(){stop();v.muted=!v.muted;sync();if(v.paused&&!v.ended)v.play()});
rep.addEventListener('click',function(){v.currentTime=0;start()});
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{threshold:.35});io.observe(box);
document.addEventListener('visibilitychange',function(){if(document.hidden&&!v.paused)v.pause();else if(!document.hidden&&v.paused&&!v.ended&&!v.hidden)v.play()});
})();
