/* AURETTO theme.js — replica de los efectos de aurettodolce.com */
(() => {
  'use strict';

  // ---------- Reveal on scroll ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const el = e.target;
        const delay = parseInt(el.dataset.delay || '0', 10);
        setTimeout(() => el.classList.add('is-revealed'), delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // ---------- Cart count helper ----------
  async function refreshCartCount() {
    try {
      const res = await fetch('/cart.js');
      const cart = await res.json();
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = cart.item_count;
        el.hidden = cart.item_count === 0;
      });
    } catch (e) { /* silent */ }
  }

  // ---------- Add to cart desde product-cards (AJAX) ----------
  document.addEventListener('submit', async (e) => {
    const form = e.target.closest('.product-card__form');
    if (!form) return;
    e.preventDefault();
    const data = new FormData(form);
    try {
      const res = await fetch('/cart/add.js', { method: 'POST', body: data });
      if (res.ok) {
        await refreshCartCount();
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          const original = btn.textContent;
          btn.textContent = '✓ Agregado';
          btn.disabled = true;
          setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 1400);
        }
      }
    } catch (err) {
      form.submit();
    }
  });

  // ---------- Product page: option selector -> variant ----------
  class ProductForm extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('form');
      if (!this.form) return;
      this.form.querySelectorAll('input[name^="options["]').forEach((input) => {
        input.addEventListener('change', () => this.onOptionChange());
      });
    }
    onOptionChange() {
      const selected = Array.from(this.form.querySelectorAll('input[name^="options["]:checked')).map((i) => i.value);
      const variantSelect = this.form.querySelector('select[name="id"]');
      if (!variantSelect) return;
      const options = Array.from(variantSelect.options);
      const match = options.find((opt) => selected.every((s) => opt.textContent.includes(s)));
      if (match) variantSelect.value = match.value;
    }
  }
  if (!customElements.get('product-form')) customElements.define('product-form', ProductForm);

  // ---------- Cart page: quantity update on change ----------
  document.querySelectorAll('[data-quantity-input]').forEach((input) => {
    let timer;
    input.addEventListener('change', () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const key = input.dataset.key;
        const qty = parseInt(input.value, 10);
        try {
          await fetch('/cart/change.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: key, quantity: qty })
          });
          window.location.reload();
        } catch (e) { /* silent */ }
      }, 400);
    });
  });

  // ---------- Marquee speed adjusts to content width ----------
  document.querySelectorAll('[data-marquee]').forEach((track) => {
    const width = track.scrollWidth;
    const duration = Math.max(25, width / 45);
    track.style.animationDuration = duration + 's';
  });

  // ---------- Recipe tabs ----------
  document.querySelectorAll('.section-recipes').forEach((section) => {
    const tabs = section.querySelectorAll('.recipes__tab');
    const cards = section.querySelectorAll('.recipe-card');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        const filter = tab.dataset.tab;
        cards.forEach((card) => {
          if (filter === 'todas' || card.dataset.tags === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  });

  // ---------- Initial ----------
  refreshCartCount();
})();
