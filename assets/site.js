(function(){
  var d=document,m=d.querySelector('.menu'),n=d.getElementById('nav');
  if(m&&n){
    var set=function(o){n.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
    m.addEventListener('click',function(){set(m.getAttribute('aria-expanded')!=='true')});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}});
  }
  var init=function(){
  // Hero slider: photos change, headline stays. Extra photos load after the page does.
  var H=d.querySelector('.hero.home'),tp=d.getElementById('hs');
  if(H&&tp){
    var B=[].slice.call(H.querySelectorAll('.hb')),P=H.querySelector('.hp'),cur=0,T=0,left=0,t0=0,D=6500,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var S=function(){return [].slice.call(H.querySelectorAll('picture'))};
    var mount=function(){if(tp){tp.parentNode.insertBefore(tp.content.cloneNode(true),tp);tp.remove();tp=null;S().forEach(function(x,i){if(i!==cur)x.setAttribute('aria-hidden','true')})}};
    var stop=function(){clearTimeout(T)};
    var run=function(ms){stop();if(H.isConnected&&H.classList.contains('play')&&!H.classList.contains('hold')){left=ms;t0=Date.now();T=setTimeout(function(){show(cur+1)},ms)}};
    var show=function(n){mount();var s=S();n=(n+s.length)%s.length;
      var im=s[n].querySelector('img'),go=function(){
        cur=n;s.forEach(function(x,i){x.classList.toggle('on',i===n);if(i===n)x.removeAttribute('aria-hidden');else x.setAttribute('aria-hidden','true')});
        B.forEach(function(b,i){b.setAttribute('aria-pressed',i===n)});left=D;run(D)};
      stop();im.loading='eager';if(im.complete&&im.naturalWidth)go();else{im.onload=go;im.onerror=function(){left=D;run(D)}}};
    var play=function(on){H.classList.toggle('play',on);P.setAttribute('aria-label',on?'Pause slideshow':'Play slideshow');if(on)run(D);else stop()};
    var hold=function(on){if(on===H.classList.contains('hold'))return;H.classList.toggle('hold',on);if(on){stop();left=Math.max(800,left-(Date.now()-t0))}else run(left||D)};
    B.forEach(function(b,i){b.addEventListener('click',function(){play(false);show(i)})});
    P.addEventListener('click',function(){play(!H.classList.contains('play'))});
    d.addEventListener('visibilitychange',function(){hold(d.hidden)});
    var x0=null;
    H.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    H.addEventListener('touchend',function(e){if(x0===null)return;var m=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(m)>50){play(false);show(cur+(m<0?1:-1))}},{passive:true});
    var begin=function(){mount();play(!still)};
    if(d.readyState==='complete')begin();else window.addEventListener('load',begin);
  }
  d.querySelectorAll('.ba').forEach(function(b){
    var r=b.querySelector('input');
    var f=function(){b.style.setProperty('--p',r.value+'%');r.setAttribute('aria-valuetext',r.value+' percent snow season, '+(100-r.value)+' percent growing season')};
    r.addEventListener('input',f);f();
  });
  // Service-area check. Runs in the browser only: nothing typed here is sent anywhere.
  var A={Etobicoke:'M8V M8W M8X M8Y M8Z M9A M9B M9C M9P M9R M9V M9W',Mississauga:'L4T L4V L4W L4X L4Y L4Z L5A L5B L5C L5E L5G L5H L5J L5K L5L L5M L5N L5P L5R L5S L5T L5V L5W',Oakville:'L6H L6J L6K L6L L6M',Burlington:'L7L L7M L7N L7P L7R L7S L7T',Milton:'L9T L9E',Georgetown:'L7G',Dundas:'L9H',Freelton:'',Hamilton:'L8E L8G L8H L8J L8K L8L L8M L8N L8P L8R L8S L8T L8V L8W L9A L9B L9C','North York':'M2H M2J M2K M2L M2M M2N M2P M2R M3A M3B M3C M3H M3J M3K M3L M3M M3N M4A M5M M6A M6B M6L M9L M9M'};
  var c=d.getElementById('cover');
  if(c)c.addEventListener('submit',function(e){
    e.preventDefault();
    var o=d.getElementById('cover-out'),v=c.elements.area.value.trim(),u=v.toUpperCase().replace(/\s+/g,' '),p=u.replace(/\s/g,'').slice(0,3),hit='';
    if(!v){o.textContent='Type a city or the first three characters of a postal code.';c.elements.area.focus();return}
    Object.keys(A).forEach(function(k){if(u===k.toUpperCase()||(p.length===3&&A[k].split(' ').indexOf(p)>-1))hit=k});
    o.textContent=!hit?'That one is not on our regular routes. Call (437) 836-1341 and we will tell you if we can help.':hit==='North York'?'Yes for spring and summer grounds work in North York. Our winter snow routes do not run there.':'Yes, we cover '+hit+' for grounds maintenance and for snow and ice. Request a quote to get started.';
  });
  // Jobber request form: loaded only when it is about to scroll into view.
  var j=d.querySelector('[data-jobber]');
  if(j){
    var go=function(){
      var id=j.getAttribute('data-jobber'),h='https://d3ey4dbjkt2f6s.cloudfront.net/assets/',l=d.createElement('link'),s=d.createElement('script'),box=d.createElement('div');
      box.id=id;j.appendChild(box);
      l.rel='stylesheet';l.href=h+'external/work_request_embed.css';d.head.appendChild(l);
      new MutationObserver(function(){var f=box.querySelector('iframe');if(f)f.title='Quote request form (Jobber)'}).observe(box,{childList:true,subtree:true});
      // Jobber posts its height: 40px while blank, then the real size. Keep the button up until the form is really there.
      window.addEventListener('message',function(e){if(e.origin==='https://clienthub.getjobber.com'&&parseInt(e.data,10)>200){var x=j.parentNode.querySelector('[data-fallback]');if(x)x.hidden=true}});
      s.src=h+'static_link/work_request_embed_snippet.js';
      s.setAttribute('clienthub_id',id);
      s.setAttribute('form_url','https://clienthub.getjobber.com/client_hubs/'+id+'/public/work_request/embedded_work_request_form');
      s.onerror=function(){box.remove()};
      d.body.appendChild(s);
    };
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();go()}},{rootMargin:'400px'});io.observe(j)}else go();
  }
  };
  window.bbInit=init;init();
  if(m&&n)window.bbMenu=function(){set(false)};
  if(location.protocol==='file:')d.querySelectorAll('a[href]').forEach(function(x){var v=x.getAttribute('href');if(v==='./')x.setAttribute('href','index.html');else if(/^[a-z0-9-]+$/.test(v))x.setAttribute('href',v+'.html')});
})();
