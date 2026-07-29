(function(){
  "use strict";

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= PRELOADER ================= */
  // Fills a small glass icon, then reveals the page and fires the staggered
  // hero entrance (driven purely by CSS via the .is-loading class toggle).
  const preloaderFill = document.getElementById('preloaderFill');
  function runPreloader(){
    if(reduceMotion){
      document.body.classList.remove('is-loading');
      return;
    }
    let h = 0;
    const grow = setInterval(()=>{
      h += 4;
      preloaderFill.setAttribute('height', Math.min(h, 84));
      preloaderFill.setAttribute('y', 96 - Math.min(h, 84));
      if(h >= 84) clearInterval(grow);
    }, 16);
    window.setTimeout(()=>{
      document.body.classList.remove('is-loading');
    }, 900);
  }
  if(document.readyState === 'complete') runPreloader();
  else window.addEventListener('load', runPreloader);
  // safety net in case load event is delayed by slow font fetches
  setTimeout(()=> document.body.classList.remove('is-loading'), 2200);

  /* ================= FLAVOR DATA ================= */
  const FLAVORS = [
    { name:'Blue Razz',    hex:'#2fe0ff', hex2:'#6a5bff', emoji:'🫐', desc:"A tart raspberry punch with an electric-blue finish. The one that started it all.", cal:90,  sugar:'14g', rating:'4.9★' },
    { name:'Pink Punch',   hex:'#ff3ea5', hex2:'#ff7a3e', emoji:'🍉', desc:"Watermelon and strawberry collide in a bright, syrupy-smooth pour.", cal:95,  sugar:'15g', rating:'4.8★' },
    { name:'Lime Burst',   hex:'#c6ff3d', hex2:'#2fe08f', emoji:'🍈', desc:"Sharp citrus lime with a cooling finish — the palate-cleanser of the lineup.", cal:80,  sugar:'12g', rating:'4.7★' },
    { name:'Mango Sunset', hex:'#ffa53e', hex2:'#ff5e5e', emoji:'🥭', desc:"Ripe mango and a whisper of chili-lime for a slow-building warmth.", cal:100, sugar:'16g', rating:'4.9★' },
    { name:'Grape Storm',  hex:'#9b5cff', hex2:'#ff3ea5', emoji:'🍇', desc:"Deep concord grape with a fizzy, almost thundery finish.", cal:92,  sugar:'14g', rating:'4.6★' }
  ];

  const root = document.documentElement;
  function setFlavor(f){
    root.style.setProperty('--flavor', f.hex);
    root.style.setProperty('--flavor-2', f.hex2);
    root.style.setProperty('--flavor-soft', hexToRgba(f.hex, 0.16));
    document.getElementById('flavorName').textContent = f.name;
    document.getElementById('flavorDesc').textContent = f.desc;
    document.getElementById('flavorEmoji').textContent = f.emoji;
    document.getElementById('flavorCal').textContent = f.cal;
    document.getElementById('flavorSugar').textContent = f.sugar;
    document.getElementById('flavorRating').textContent = f.rating;
    document.querySelectorAll('.flavor-chip').forEach(chip=>{
      chip.classList.toggle('active', chip.dataset.name === f.name);
    });
  }
  function hexToRgba(hex, a){
    const v = hex.replace('#','');
    const r = parseInt(v.substring(0,2),16), g = parseInt(v.substring(2,4),16), b = parseInt(v.substring(4,6),16);
    return `rgba(${r},${g},${b},${a})`;
  }

  const switcher = document.getElementById('flavorSwitcher');
  FLAVORS.forEach((f,i)=>{
    const chip = document.createElement('button');
    chip.className = 'flavor-chip' + (i===0 ? ' active':'');
    chip.dataset.name = f.name;
    chip.innerHTML = `<span class="swatch" style="background:${f.hex}"></span>${f.name}`;
    chip.addEventListener('click', ()=> setFlavor(f));
    switcher.appendChild(chip);
  });
  setFlavor(FLAVORS[0]);

  /* ================= CUSTOM CURSOR ================= */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  window.addEventListener('mousemove', (e)=>{
    dot.style.left = e.clientX+'px'; dot.style.top = e.clientY+'px';
    ring.style.left = e.clientX+'px'; ring.style.top = e.clientY+'px';
  });
  document.querySelectorAll('a, button, .pill, .flavor-chip, input, textarea').forEach(el=>{
    el.addEventListener('mouseenter', ()=> ring.classList.add('grow'));
    el.addEventListener('mouseleave', ()=> ring.classList.remove('grow'));
  });

  /* ================= BACKGROUND BUBBLES + ICE ================= */
  const bgFx = document.getElementById('bgFx');
  function spawnBubbles(n){
    for(let i=0;i<n;i++){
      const b = document.createElement('div');
      b.className='bubble';
      const size = 8 + Math.random()*22;
      b.style.width = size+'px'; b.style.height = size+'px';
      b.style.left = Math.random()*100+'%';
      b.style.setProperty('--drift', (Math.random()*60-30)+'px');
      const dur = 10 + Math.random()*14;
      b.style.animationDuration = dur+'s';
      b.style.animationDelay = (-Math.random()*dur)+'s';
      bgFx.appendChild(b);
    }
  }
  function spawnIce(n){
    for(let i=0;i<n;i++){
      const c = document.createElement('div');
      c.className='ice-cube';
      c.style.left = Math.random()*100+'%';
      const dur = 12+Math.random()*10;
      c.style.animationDuration = dur+'s';
      c.style.animationDelay = (-Math.random()*dur)+'s';
      bgFx.appendChild(c);
    }
  }
  spawnBubbles(22);
  spawnIce(8);

  /* ================= NAVBAR SCROLL + ACTIVE LINK ================= */
  const navHeader = document.getElementById('navHeader');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', ()=>{
    navHeader.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach(sec=>{
      const top = sec.offsetTop - 140;
      if(window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(a=>{
      a.classList.toggle('active', a.getAttribute('href') === '#'+current);
    });
  });

  /* ================= MOBILE MENU ================= */
  const burger = document.getElementById('burgerBtn');
  const navLinksEl = document.getElementById('navLinks');
  burger.addEventListener('click', ()=>{
    navLinksEl.classList.toggle('open');
  });
  navLinksEl.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=> navLinksEl.classList.remove('open'));
  });

  /* ================= SCROLL REVEAL ================= */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el=> io.observe(el));

  /* ================= SUSTAINABILITY RING ================= */
  const ringFill = document.getElementById('ringFill');
  const ringPct = document.getElementById('ringPct');
  const ringSection = document.getElementById('sustainability');
  let ringDone = false;
  const ringIo = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !ringDone){
        ringDone = true;
        const circumference = 2 * Math.PI * 120;
        const target = 0.94; // 94%
        ringFill.style.strokeDashoffset = circumference * (1 - target);
        animateCount(ringPct, 0, 94, 1400, '%');
      }
    });
  }, { threshold: 0.4 });
  ringIo.observe(ringSection);

  function animateCount(el, start, end, dur, suffix){
    const t0 = performance.now();
    function step(now){
      const p = Math.min(1, (now-t0)/dur);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(start + (end-start)*eased) + (suffix||'');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ================= REWARDS COUNTER ================= */
  const rewardsSection = document.getElementById('rewards');
  let rewardsDone = false;
  const rewardsIo = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !rewardsDone){
        rewardsDone = true;
        animateCount(document.getElementById('rewardsPoints'), 0, 660, 1200, '');
        document.getElementById('progressFill').style.width = '66%';
      }
    });
  }, { threshold: 0.4 });
  rewardsIo.observe(rewardsSection);

  /* ================= RECIPE BUILDER ================= */
  const baseGroup = document.getElementById('baseGroup');
  const boostGroup = document.getElementById('boostGroup');
  const rimGroup = document.getElementById('rimGroup');
  const recipePreview = document.getElementById('recipePreview');
  const recipeTitle = document.getElementById('recipeTitle');
  const recipeDesc = document.getElementById('recipeDesc');

  const BASE_COLORS = {
    'Blue Razz': ['#2fe0ff','#6a5bff'],
    'Pink Punch': ['#ff3ea5','#ff7a3e'],
    'Lime Burst': ['#c6ff3d','#2fe08f'],
    'Mango Sunset': ['#ffa53e','#ff5e5e']
  };

  function selectPill(group, btn){
    group.querySelectorAll('.pill').forEach(p=> p.classList.remove('active'));
    btn.classList.add('active');
  }

  function updateRecipe(){
    const base = baseGroup.querySelector('.pill.active').dataset.base;
    const boost = boostGroup.querySelector('.pill.active').dataset.boost;
    const rim = rimGroup.querySelector('.pill.active').dataset.rim;
    const colors = BASE_COLORS[base] || ['#2fe0ff','#6a5bff'];
    recipePreview.style.background = `linear-gradient(160deg, ${colors[0]}, ${colors[1]})`;
    recipeTitle.textContent = `${base} + ${boost}`;
    recipeDesc.textContent = rim === 'No Rim' ? 'No rim — clean and classic.' : `Finished with a ${rim.toLowerCase()}.`;
  }

  [baseGroup, boostGroup, rimGroup].forEach(group=>{
    group.querySelectorAll('.pill').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        selectPill(group, btn);
        updateRecipe();
      });
    });
  });
  updateRecipe();

  /* ================= PRODUCTS + CART ================= */
  const PRODUCTS = [
    { name:'Blue Razz 4-Pack', emoji:'🥤', price: 9.99 },
    { name:'Pink Punch 4-Pack', emoji:'🍉', price: 9.99 },
    { name:'Lime Burst 4-Pack', emoji:'🍈', price: 9.99 },
    { name:'Mango Sunset 4-Pack', emoji:'🥭', price: 9.99 },
    { name:'Grape Storm 4-Pack', emoji:'🍇', price: 9.99 },
    { name:'Mixed Case (24)', emoji:'📦', price: 44.99 }
  ];

  const productGrid = document.getElementById('productGrid');
  let cart = [];

  PRODUCTS.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">${p.emoji}</div>
      <div class="product-info">
        <h4>${p.name}</h4>
        <p>Cold-pressed fruit, natural fizz, zero artificial dye.</p>
        <div class="product-footer">
          <span class="price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" title="Add to cart">+</button>
        </div>
      </div>`;
    card.querySelector('.add-btn').addEventListener('click', ()=> addToCart(p));
    productGrid.appendChild(card);
  });

  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');

  function addToCart(p){
    const existing = cart.find(i=> i.name === p.name);
    if(existing) existing.qty++;
    else cart.push({ ...p, qty:1 });
    renderCart();
    openCart();
  }

  function renderCart(){
    const totalCount = cart.reduce((s,i)=> s+i.qty, 0);
    cartCount.textContent = totalCount;
    if(cart.length === 0){
      cartItems.innerHTML = '<p class="cart-empty">Your cart is empty — go grab a flavor.</p>';
      cartTotal.textContent = '$0.00';
      return;
    }
    cartItems.innerHTML = cart.map(i=>`
      <div class="cart-item">
        <span class="emoji">${i.emoji}</span>
        <div class="info"><h5>${i.name}</h5><span>Qty ${i.qty} · $${(i.price*i.qty).toFixed(2)}</span></div>
      </div>
    `).join('');
    const total = cart.reduce((s,i)=> s + i.price*i.qty, 0);
    cartTotal.textContent = '$'+total.toFixed(2);
  }

  function openCart(){ cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); }
  function closeCart(){
    cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open');
    // reset to the cart view if it was left showing the confirmation
    cartConfirm.classList.remove('show');
    cartFooter.style.display = '';
  }

  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  /* ================= CHECKOUT (front-end simulation) ================= */
  // There's no backend here, so "checkout" means: validate the cart isn't
  // empty, generate an order number, and show a real confirmation state —
  // rather than a button that silently does nothing.
  const checkoutBtn = document.getElementById('checkoutBtn');
  const cartConfirm = document.getElementById('cartConfirm');
  const cartFooter = document.getElementById('cartFooter');
  const orderNumber = document.getElementById('orderNumber');
  const continueShopping = document.getElementById('continueShopping');

  checkoutBtn.addEventListener('click', ()=>{
    if(cart.length === 0){
      cartDrawer.classList.add('cart-shake');
      setTimeout(()=> cartDrawer.classList.remove('cart-shake'), 400);
      return;
    }
    const id = 'SL-' + Math.floor(1000 + Math.random()*9000);
    orderNumber.textContent = '#' + id;
    cartFooter.style.display = 'none';
    cartConfirm.classList.add('show');
  });

  continueShopping.addEventListener('click', ()=>{
    cart = [];
    renderCart();
    cartConfirm.classList.remove('show');
    cartFooter.style.display = '';
    closeCart();
  });

  /* ================= SCROLL PROGRESS BAR ================= */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    progressBar.style.width = (max > 0 ? (scrolled/max)*100 : 0) + '%';
  }
  window.addEventListener('scroll', updateProgress);
  updateProgress();

  /* ================= MAGNETIC BUTTONS ================= */
  // Buttons subtly follow the cursor within their bounds, then spring back —
  // a small, deliberate touch rather than a generic hover state.
  if(!reduceMotion){
    document.querySelectorAll('.magnetic').forEach(btn=>{
      btn.addEventListener('mousemove', (e)=>{
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;
        btn.style.transition = 'transform .12s linear';
        btn.style.transform = `translate(${x*0.28}px, ${y*0.5}px)`;
      });
      btn.addEventListener('mouseleave', ()=>{
        btn.style.transition = 'transform .5s cubic-bezier(0.16,1,0.3,1)';
        btn.style.transform = 'translate(0,0)';
      });
    });
  }

  /* ================= HERO CAN PARALLAX ================= */
  const canStage = document.getElementById('canStage');
  if(canStage && !reduceMotion){
    canStage.addEventListener('mousemove', (e)=>{
      const rect = canStage.getBoundingClientRect();
      const x = (e.clientX - rect.left)/rect.width - 0.5;
      const y = (e.clientY - rect.top)/rect.height - 0.5;
      canStage.style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
    });
    canStage.addEventListener('mouseleave', ()=>{
      canStage.style.transform = 'perspective(800px) rotateY(0) rotateX(0)';
    });
  }

  /* ================= HERO STAT COUNT-UP ================= */
  document.querySelectorAll('.hero-stat b[data-count]').forEach(el=>{
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    setTimeout(()=> animateCount(el, 0, target, 1100, suffix), 500);
  });

  /* ================= CONTACT FORM (front-end only) ================= */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    formNote.classList.add('show');
    form.reset();
    setTimeout(()=> formNote.classList.remove('show'), 4000);
  });

})();
