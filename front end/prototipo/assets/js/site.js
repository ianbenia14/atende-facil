// site.js - added by assistant
(function(){
  // Helper: add high contrast toggle button
  function addContrastToggle(){
    if(document.getElementById('contrast-toggle')) return;
    var btn=document.createElement('button');
    btn.id='contrast-toggle';
    btn.type='button';
    btn.innerText='Alto Contraste';
    btn.style.position='fixed';
    btn.style.right='12px';
    btn.style.bottom='12px';
    btn.style.zIndex=9999;
    btn.setAttribute('aria-pressed','false');
    btn.onclick=function(){
      document.body.classList.toggle('high-contrast');
      var pressed = document.body.classList.contains('high-contrast');
      btn.setAttribute('aria-pressed', String(pressed));
      localStorage.setItem('highContrast', pressed ? '1' : '0');
    };
    document.body.appendChild(btn);
    // restore
    if(localStorage.getItem('highContrast')==='1') {
      document.body.classList.add('high-contrast');
      btn.setAttribute('aria-pressed','true');
    }
  }

  // Active menu link detection
  function setActiveMenu(){
    try{
      var links = document.querySelectorAll('a[href]');
      var path = location.pathname.split('/').pop();
      links.forEach(function(a){
        var href = a.getAttribute('href').split('/').pop();
        if(href && path && href === path){
          a.classList.add('active');
          a.setAttribute('aria-current','page');
        }
      });
    }catch(e){ console.error(e); }
  }

  // Simple carousel initializer: looks for .carousel elements
  function initCarousels(){
    var carousels = document.querySelectorAll('.carousel');
    carousels.forEach(function(c){
      if(c.dataset.inited) return;
      c.dataset.inited = '1';
      var slides = Array.from(c.children);
      // wrap
      var track = document.createElement('div'); track.className='carousel-track';
      slides.forEach(function(s){ 
        var wrap = document.createElement('div'); wrap.className='carousel-slide';
        wrap.appendChild(s.cloneNode(true));
        track.appendChild(wrap);
      });
      // clear and append
      c.innerHTML=''; c.appendChild(track);
      // controls
      var prev = document.createElement('button'); prev.className='carousel-control prev'; prev.innerText='‹';
      var next = document.createElement('button'); next.className='carousel-control next'; next.innerText='›';
      c.appendChild(prev); c.appendChild(next);
      var index=0;
      function update(){ track.style.transform='translateX(' + (-index*100) + '%)'; }
      prev.addEventListener('click', function(){ index = Math.max(0, index-1); update(); });
      next.addEventListener('click', function(){ index = Math.min(track.children.length-1, index+1); update(); });
      // keyboard
      c.tabIndex = 0;
      c.addEventListener('keydown', function(e){ if(e.key==='ArrowLeft') prev.click(); if(e.key==='ArrowRight') next.click(); });
    });
  }

  // Cart counter utilities
  function updateCartCount(){
    var count = Number(localStorage.getItem('cartCount') || 0);
    document.querySelectorAll('.cart-count').forEach(function(el){ el.textContent = count; });
  }
  window.addToCart = function(n){
    var count = Number(localStorage.getItem('cartCount') || 0) + (Number(n) || 1);
    localStorage.setItem('cartCount', String(count));
    updateCartCount();
  };

  // Toggle classes on click for elements with data-toggle-class and data-target
  function initToggleables(){
    document.querySelectorAll('[data-toggle-class]').forEach(function(btn){
      btn.addEventListener('click', function(e){
        var targetSelector = btn.getAttribute('data-target');
        var className = btn.getAttribute('data-toggle-class');
        var target = targetSelector ? document.querySelector(targetSelector) : document.body;
        if(!target) return;
        target.classList.toggle(className);
      });
    });
  }

  // Scroll-based activation: elements with data-scroll-active
  function initScrollObservers(){
    var items = document.querySelectorAll('[data-scroll-active]');
    if('IntersectionObserver' in window){
      var obs = new IntersectionObserver(function(entries){
        entries.forEach(function(ent){
          if(ent.isIntersecting) ent.target.classList.add('scroll-active');
          else ent.target.classList.remove('scroll-active');
        });
      }, {threshold:0.2});
      items.forEach(function(it){ obs.observe(it); });
    } else {
      // fallback: simple onscroll
      function check(){
        var h = window.innerHeight;
        items.forEach(function(it){
          var r = it.getBoundingClientRect();
          if(r.top < h*0.8 && r.bottom > 0) it.classList.add('scroll-active'); else it.classList.remove('scroll-active');
        });
      }
      window.addEventListener('scroll', check); check();
    }
  }

  // Auto-run on DOM ready
  function ready(fn){
    if(document.readyState!='loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function(){
    addContrastToggle();
    setActiveMenu();
    initCarousels();
    updateCartCount();
    initToggleables();
    initScrollObservers();
    // expose some info
    console.log('Site helpers initialized: breakpoints at 768px and 1200px. High contrast toggle added. Cart API: addToCart(n).');
  });
})();