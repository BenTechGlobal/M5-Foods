/* ==========================================================================
   M5-FOODS — APP.JS
   Vanilla ES6+. Handles: menu render/filter, cart state + drawer,
   scroll-reveal animation, hero word rotator, nav & header behavior,
   and lightweight form handling.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     1. MENU DATA
     ------------------------------------------------------------------ */
  const MENU = [
    {
      id: 'sw-pounded-yam',
      category: 'swallow',
      name: 'Pounded Yam',
      desc: 'Hand-pounded fresh to order — smooth, stretchy, no lumps.',
      price: 2500,
      spice: 0,
      badge: 'Bestseller',
      img: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'sw-amala',
      category: 'swallow',
      name: 'Amala Dudu',
      desc: 'Dark yam-flour swallow, the Ibadan way — deep, earthy flavour.',
      price: 2000,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1626711934535-9c30622b0e12?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'sw-eba',
      category: 'swallow',
      name: 'Eba',
      desc: 'Garri swallow, firm and filling, made fresh per order.',
      price: 1500,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1626082827449-2d7e34d1c7b2?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'sw-semo',
      category: 'swallow',
      name: 'Semovita',
      desc: 'Smooth semolina swallow, a lighter everyday choice.',
      price: 1500,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'so-egusi',
      category: 'soup',
      name: 'Ẹ̀gúsí Soup',
      desc: 'Ground melon-seed soup with assorted meat and ẹ̀fọ́.',
      price: 3200,
      spice: 2,
      badge: 'Bestseller',
      img: 'https://images.unsplash.com/photo-1604908176997-3c4b6f6c1b6b?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'so-ewedu',
      category: 'soup',
      name: 'Ewedu &amp; Gbegiri',
      desc: 'Classic Ibadan pairing — silky jute-leaf soup with bean soup.',
      price: 3000,
      spice: 1,
      img: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'so-okra',
      category: 'soup',
      name: 'Okra Soup',
      desc: 'Fresh-cut okra, stock fish and a peppery ata-rodo base.',
      price: 3000,
      spice: 2,
      img: 'https://images.unsplash.com/photo-1606850246029-dd00fc327ea4?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'so-ogbono',
      category: 'soup',
      name: 'Ogbono Soup',
      desc: 'Draw soup made from ground wild-mango seeds, deeply savoury.',
      price: 3200,
      spice: 1,
      img: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ri-jollof',
      category: 'rice',
      name: 'Party Jollof Rice',
      desc: 'Smoky party-style jollof, cooked over firewood for real depth.',
      price: 2200,
      spice: 1,
      badge: 'Bestseller',
      img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ri-fried',
      category: 'rice',
      name: 'Fried Rice',
      desc: 'Mixed vegetables, liver and prawns in seasoned fried rice.',
      price: 2200,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'ri-ofada',
      category: 'rice',
      name: 'Ofada Rice &amp; Ayamase',
      desc: 'Local unpolished rice with fiery green-pepper ayamase sauce.',
      price: 3500,
      spice: 3,
      img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'pr-assorted',
      category: 'protein',
      name: 'Assorted Meat Pack',
      desc: 'Shaki, roundabout, ponmo and beef — the full native mix.',
      price: 3000,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'pr-asun',
      category: 'protein',
      name: 'Asun (Grilled Goat)',
      desc: 'Char-grilled goat meat tossed in pepper and onions.',
      price: 3500,
      spice: 3,
      img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'pr-moimoi',
      category: 'protein',
      name: 'Moi Moi',
      desc: 'Steamed bean pudding with egg and fish, wrapped fresh.',
      price: 1200,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1626200758767-32b5d1c8b9f6?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'pr-plantain',
      category: 'protein',
      name: 'Fried Plantain (Dodo)',
      desc: 'Sweet ripe plantain, fried golden — the perfect side.',
      price: 1000,
      spice: 0,
      img: 'https://images.unsplash.com/photo-1587822958117-e02fb2c0da42?auto=format&fit=crop&w=500&q=80'
    }
  ];

  const DELIVERY_FEE = 1200;
  const currency = (n) => '₦' + n.toLocaleString('en-NG');

  /* ------------------------------------------------------------------
     2. STATE
     ------------------------------------------------------------------ */
  let cart = {};        // { itemId: qty }
  let activeFilter = 'all';

  /* ------------------------------------------------------------------
     3. DOM REFS
     ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const menuGrid = $('#menuGrid');
  const filterPills = $$('.filter-pill');
  const cartToggle = $('#cartToggle');
  const cartClose = $('#cartClose');
  const cartOverlay = $('#cartOverlay');
  const cartDrawer = $('#cartDrawer');
  const cartBody = $('#cartBody');
  const cartBadge = $('#cartBadge');
  const cartSubtotalEl = $('#cartSubtotal');
  const cartDeliveryEl = $('#cartDelivery');
  const cartTotalEl = $('#cartTotal');
  const checkoutBtn = $('#checkoutBtn');
  const toast = $('#toast');
  const siteHeader = $('#siteHeader');
  const navToggle = $('#navToggle');

  /* ------------------------------------------------------------------
     4. RENDER MENU
     ------------------------------------------------------------------ */
  function spiceIcons(level) {
    let html = '';
    for (let i = 0; i < 3; i++) {
      html += `<i class="fa-solid fa-pepper-hot ${i < level ? '' : 'is-dim'}"></i>`;
    }
    return html;
  }

  function renderMenu() {
    const items = activeFilter === 'all' ? MENU : MENU.filter(i => i.category === activeFilter);

    if (!items.length) {
      menuGrid.innerHTML = `<p class="menu-grid__empty">No dishes in this category yet — check back soon.</p>`;
      return;
    }

    menuGrid.innerHTML = items.map(item => `
      <article class="food-card" data-id="${item.id}">
        <div class="food-card__img">
          ${item.badge ? `<span class="food-card__badge">${item.badge}</span>` : ''}
          <img src="${item.img}" alt="${item.name.replace(/&amp;/g, '&')}" loading="lazy">
        </div>
        <div class="food-card__body">
          <div class="food-card__top">
            <h3>${item.name}</h3>
            <span class="food-card__price">${currency(item.price)}</span>
          </div>
          <p class="food-card__desc">${item.desc}</p>
          <div class="food-card__footer">
            <div class="food-card__spice" aria-label="Spice level ${item.spice} of 3">${spiceIcons(item.spice)}</div>
            <button class="add-btn" data-add="${item.id}">
              <i class="fa-solid fa-plus" aria-hidden="true"></i> Add
            </button>
          </div>
        </div>
      </article>
    `).join('');

    // Re-observe newly injected cards for scroll-reveal
    $$('.food-card', menuGrid).forEach(card => revealObserver.observe(card));
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => { p.classList.remove('is-active'); p.setAttribute('aria-selected', 'false'); });
      pill.classList.add('is-active');
      pill.setAttribute('aria-selected', 'true');
      activeFilter = pill.dataset.filter;
      renderMenu();
    });
  });

  menuGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    addToCart(btn.dataset.add);
    btn.classList.add('is-added');
    btn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i> Added`;
    setTimeout(() => {
      btn.classList.remove('is-added');
      btn.innerHTML = `<i class="fa-solid fa-plus" aria-hidden="true"></i> Add`;
    }, 1200);
  });

  /* ------------------------------------------------------------------
     5. CART LOGIC
     ------------------------------------------------------------------ */
  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    bumpBadge();
    showToast(`Added ${findItem(id).name.replace(/&amp;/g, '&')} to your order`);
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    updateCartUI();
  }

  function removeFromCart(id) {
    delete cart[id];
    updateCartUI();
  }

  function findItem(id) {
    return MENU.find(i => i.id === id);
  }

  function cartCount() {
    return Object.values(cart).reduce((sum, q) => sum + q, 0);
  }

  function cartSubtotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => sum + findItem(id).price * qty, 0);
  }

  function bumpBadge() {
    cartBadge.classList.remove('is-bumped');
    // force reflow to restart animation
    void cartBadge.offsetWidth;
    cartBadge.classList.add('is-bumped');
  }

  function updateCartUI() {
    const count = cartCount();
    cartBadge.textContent = count;

    const ids = Object.keys(cart);
    if (!ids.length) {
      cartBody.innerHTML = `
        <div class="cart-drawer__empty">
          <i class="fa-solid fa-bowl-food" aria-hidden="true"></i>
          <p>Your basket is empty.<br>Add a dish from the menu to get started.</p>
        </div>`;
    } else {
      cartBody.innerHTML = ids.map(id => {
        const item = findItem(id);
        const qty = cart[id];
        const name = item.name.replace(/&amp;/g, '&');
        return `
          <div class="cart-item" data-id="${id}">
            <div class="cart-item__img"><img src="${item.img}" alt="${name}"></div>
            <div class="cart-item__info">
              <h4>${name}</h4>
              <span>${currency(item.price)}</span>
            </div>
            <div class="cart-item__qty">
              <button data-qty="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
              <span>${qty}</span>
              <button data-qty="1" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
              <button class="cart-item__remove" data-remove aria-label="Remove ${name}"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>`;
      }).join('');
    }

    const subtotal = cartSubtotal();
    const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
    cartSubtotalEl.textContent = currency(subtotal);
    cartDeliveryEl.textContent = currency(delivery);
    cartTotalEl.textContent = currency(subtotal + delivery);
    checkoutBtn.disabled = subtotal === 0;
    checkoutBtn.style.opacity = subtotal === 0 ? '0.5' : '1';
    checkoutBtn.style.pointerEvents = subtotal === 0 ? 'none' : 'auto';
  }

  cartBody.addEventListener('click', (e) => {
    const row = e.target.closest('.cart-item');
    if (!row) return;
    const id = row.dataset.id;

    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) changeQty(id, Number(qtyBtn.dataset.qty));

    if (e.target.closest('[data-remove]')) removeFromCart(id);
  });

  /* ------------------------------------------------------------------
     6. CART DRAWER OPEN/CLOSE
     ------------------------------------------------------------------ */
  function openCart() {
    cartDrawer.classList.add('is-open');
    cartOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  checkoutBtn.addEventListener('click', () => {
    if (cartCount() === 0) return;
    showToast('Order submitted! We\u2019ll confirm by SMS shortly.');
    cart = {};
    updateCartUI();
    setTimeout(closeCart, 900);
  });

  /* ------------------------------------------------------------------
     7. TOAST
     ------------------------------------------------------------------ */
  let toastTimer;
  function showToast(msg) {
    clearTimeout(toastTimer);
    toast.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${msg}`;
    toast.classList.add('is-shown');
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2600);
  }

  /* ------------------------------------------------------------------
     8. SCROLL-REVEAL (IntersectionObserver)
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  $$('[data-reveal]').forEach((el, i) => {
    el.style.setProperty('--i', i % 6);
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------
     9. HERO WORD ROTATOR
     ------------------------------------------------------------------ */
  const rotatorWords = ['pounded fresh', 'delivered hot', 'catered right', 'for the culture'];
  const rotatorEl = $('#heroRotator');
  let rotatorIndex = 0;
  if (rotatorEl) {
    setInterval(() => {
      rotatorIndex = (rotatorIndex + 1) % rotatorWords.length;
      rotatorEl.style.opacity = '0';
      rotatorEl.style.transform = 'translateY(6px)';
      setTimeout(() => {
        rotatorEl.textContent = rotatorWords[rotatorIndex];
        rotatorEl.style.transition = 'opacity 320ms ease, transform 320ms ease';
        rotatorEl.style.opacity = '1';
        rotatorEl.style.transform = 'translateY(0)';
      }, 260);
    }, 2800);
  }

  /* ------------------------------------------------------------------
     10. HEADER SCROLL STATE + MOBILE NAV
     ------------------------------------------------------------------ */
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  $$('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------
     11. FORMS (catering quote + newsletter) — front-end only stubs
     ------------------------------------------------------------------ */
  const cateringForm = $('#cateringForm');
  const cateringStatus = $('#cateringStatus');
  cateringForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cateringForm.checkValidity()) {
      cateringForm.reportValidity();
      return;
    }
    cateringStatus.textContent = 'Thanks! Our catering desk will reach out within 24 hours.';
    cateringStatus.classList.add('is-success');
    cateringForm.reset();
    showToast('Catering request received');
  });

  const newsletterForm = $('#newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Subscribed! Watch your inbox on Friday.');
    newsletterForm.reset();
  });

  /* ------------------------------------------------------------------
     12. FOOTER YEAR
     ------------------------------------------------------------------ */
  $('#year').textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     13. INIT
     ------------------------------------------------------------------ */
  renderMenu();
  updateCartUI();
})();
