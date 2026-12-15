if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.hidden=true}}
var bill=document.getElementById('bill');
function calc(){
  var v=+bill.value, save=Math.round(v*12*0.7), kw=Math.max(1,Math.round(v/1500));
  document.getElementById('b').textContent=v.toLocaleString();
  document.getElementById('s').textContent=save.toLocaleString();
  document.getElementById('k').textContent=kw;
  
}
bill.addEventListener('input',calc);calc();
var formStart=Date.now();
document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();
  var ok=document.getElementById('ok');
  if(document.getElementById('hp').value){return}
  if(Date.now()-formStart<3000){ok.textContent='Please check your details and try again.';return}
  try{var h=JSON.parse(sessionStorage.getItem('dip_sends')||'[]').filter(function(x){return Date.now()-x<3600000});
    if(h.length>=3){ok.textContent='Too many requests. Please call us instead: 09692114810.';return}
    h.push(Date.now());sessionStorage.setItem('dip_sends',JSON.stringify(h))}catch(x){}
  var nm=document.getElementById('n').value.trim(),em=document.getElementById('e').value.trim();
  if(!/^[A-Za-z\u00C0-\u024F .'-]{2,60}$/.test(nm)){ok.textContent='Please enter a valid name (letters only).';return}
  if(em.length>100||!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(em)){ok.textContent='Please enter a valid email address.';return}
  ok.textContent='Thanks, '+nm+'. If your email app did not open, please email rjmanubag3@gmail.com or call 09692114810.';
  var a=document.createElement('a');a.href='mailto:rjmanubag3@gmail.com?subject='+encodeURIComponent('Solar quote request')+'&body='+encodeURIComponent('Name: '+nm+'\nEmail: '+em);a.click();
  this.reset();formStart=Date.now();
});
var GALLERY=[]; /* add more items: {type:'image'|'video', src:'/_blob/ID', caption:'Text'} */
(function(){var c=['Installation team mounting solar panels on a rooftop','Securing panels to the mounting rails','Wiring and microinverter setup on the roof','Rooftop solar panel array','Installation team on site with cabling'];
  document.querySelectorAll('.bgfx img').forEach(function(im,i){GALLERY.push({type:'image',src:im.getAttribute('src'),caption:c[i]||''})})})();
function drawGal(){
  var box=document.getElementById('gal');box.textContent='';
  if(!GALLERY.length){
    for(var k=1;k<=6;k++){var d=document.createElement('div');d.className='ph';var b=document.createElement('b');b.textContent='Slot '+k;d.appendChild(b);d.appendChild(document.createTextNode('Your photo or video goes here'));box.appendChild(d)}
    return;
  }
  GALLERY.forEach(function(i){
    var f=document.createElement('figure'),m;
    if(i.type==='video'){m=document.createElement('video');m.controls=true;m.preload='metadata';m.src=i.src}
    else{m=document.createElement('img');m.loading='lazy';m.alt=i.caption||'Solar installation';m.src=i.src;m.addEventListener('click',function(){var o=document.createElement('div');o.className='lb';var im=document.createElement('img');im.src=i.src;im.alt=m.alt;o.appendChild(im);o.addEventListener('click',function(){o.remove()});document.body.appendChild(o)})}
    f.appendChild(m);
    if(i.caption){var c=document.createElement('figcaption');c.textContent=i.caption;f.appendChild(c)}
    box.appendChild(f);
  });
}
drawGal();
var TESTIMONIALS=[]; /* add only REAL reviews with the customer's permission: {quote:'Their words', who:'Homeowner, Cebu'} */
(function(){var sec=document.getElementById('reviews');
  if(!TESTIMONIALS.length){sec.remove();return}
  var g=document.getElementById('tgrid');
  TESTIMONIALS.forEach(function(t){var c=document.createElement('figure');c.className='tcard';var q=document.createElement('blockquote');q.textContent='\u201c'+t.quote+'\u201d';var w=document.createElement('figcaption');w.textContent=t.who||'Customer';c.appendChild(q);c.appendChild(w);g.appendChild(c)});
})();
(function(){var svg=document.getElementById('bp'),btn=document.getElementById('bpPlay'),tilt=document.getElementById('bpTilt'),stage=document.getElementById('bpStage');
var playing=!window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function set(){stage.classList.toggle('paused',!playing);btn.textContent=playing?'Pause':'Play';btn.setAttribute('aria-pressed',String(playing));try{if(playing){svg.unpauseAnimations()}else{svg.pauseAnimations()}}catch(e){}}
btn.addEventListener('click',function(){playing=!playing;set()});
tilt.addEventListener('input',function(){stage.style.transform='perspective(1100px) rotateX('+tilt.value+'deg) rotateZ('+(-tilt.value/2)+'deg)'});
set();})();
document.querySelectorAll('.tile').forEach(function(t){var el=t.firstElementChild;
  t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--ry',(x*26).toFixed(1)+'deg');el.style.setProperty('--rx',(-y*26).toFixed(1)+'deg')});
  function rs(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}
  t.addEventListener('pointerleave',rs);t.addEventListener('pointercancel',rs)});
var names=['home','products','how','savings','gallery','about','contact'];
function route(){
  var h=location.hash.replace('#','');
  if(names.indexOf(h)<0)h='home';
  document.querySelectorAll('.view').forEach(function(el){el.hidden=el.dataset.view!==h});
  document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});
  document.title=(h==='home'?'':h.charAt(0).toUpperCase()+h.slice(1)+' – ')+'DIP Power';
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);route();