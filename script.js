/* ═══════════════════════════════════════════════════════
   SCRIPT.JS — Luiz Miguel Landing Page
   Modular, performant, ES6+
   ═══════════════════════════════════════════════════════ */

;(function () {
  'use strict';

  /* ─── CONFIG ─── */
  const WA_PHONE = '5591992425986';
  const WA_MESSAGE = 'Olá Luiz Miguel! Gostaria de fazer um orçamento para formatação do meu trabalho técnico.';

  /* ─── UTILITIES ─── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const now = () => {
    const d = new Date();
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  /* ═══════════════════════════════════════
     1. FOOTER YEAR
     ═══════════════════════════════════════ */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ═══════════════════════════════════════
     2. NAVBAR — Scroll & Mobile Toggle
     ═══════════════════════════════════════ */
  const navbar = $('.navbar');
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');

  let lastScroll = 0;
  let scrollTicking = false;
  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 50);
    if (y > 600) {
      navbar.classList.toggle('nav-hidden', y > lastScroll);
    } else {
      navbar.classList.remove('nav-hidden');
    }
    lastScroll = y;
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', open);
      navToggle.setAttribute('aria-expanded', open);
    });
    // Close mobile menu on link click
    $$('a', navLinks).forEach(link =>
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ═══════════════════════════════════════
     3. SCROLL REVEAL ANIMATIONS
     ═══════════════════════════════════════ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.style.getPropertyValue('--delay');
          if (delay) entry.target.style.transitionDelay = delay;
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal, .reveal-up, .reveal-left, .reveal-right').forEach(el =>
    revealObserver.observe(el)
  );

  /* ═══════════════════════════════════════
     3.5. MOUSE GLOW EFFECT (Subtle)
     ═══════════════════════════════════════ */
  let glowTicking = false;
  let glowX = 0, glowY = 0;
  document.addEventListener('mousemove', e => {
    glowX = e.clientX;
    glowY = e.clientY;
    if (!glowTicking) {
      requestAnimationFrame(() => {
        document.body.style.setProperty('--mx', `${glowX}px`);
        document.body.style.setProperty('--my', `${glowY}px`);
        glowTicking = false;
      });
      glowTicking = true;
    }
  }, { passive: true });

  /* ═══════════════════════════════════════
     4. ANIMATED COUNTERS
     ═══════════════════════════════════════ */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  $$('.stat-number').forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();

    function tick(timestamp) {
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ═══════════════════════════════════════
     5. FAQ ACCORDION
     ═══════════════════════════════════════ */
  $$('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');

      // Close all
      $$('.faq-item').forEach(i => i.classList.remove('open'));
      $$('.faq-question').forEach(b => b.setAttribute('aria-expanded', 'false'));

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ═══════════════════════════════════════
     6. WHATSAPP REDIRECT
     ═══════════════════════════════════════ */
  $$('a[href="#contato"]').forEach(btn => {
    btn.addEventListener('click', e => {
      if (btn.classList.contains('btn-xl') || btn.classList.contains('btn-lg')) {
        e.preventDefault();
        const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(WA_MESSAGE)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });

  /* ═══════════════════════════════════════
     6.5. CONTACT FORM
     ═══════════════════════════════════════ */
  const contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#name').value.trim();
      const email = $('#email').value.trim();
      const phone = $('#phone').value.trim();
      const service = $('#service').value;
      const message = $('#message').value.trim();

      if (!name || !email || !phone || !service || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      // Construir mensagem para WhatsApp
      const waMessage = `Olá Luiz Miguel!\n\nMeu nome é ${name}\nE-mail: ${email}\nWhatsApp: ${phone}\nServiço: ${service}\n\nMensagem:\n${message}`;
      const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(waMessage)}`;
      window.open(url, '_blank', 'noopener,noreferrer');

      // Limpar formulário
      contactForm.reset();
    });
  }

  /* ═══════════════════════════════════════
     7. CHATBOT — Interface + Response Engine
     ═══════════════════════════════════════ */
  const chatFab = $('#chatFab');
  const chatWindow = $('#chatWindow');
  const chatClose = $('#chatClose');
  const chatClear = $('#chatClear');
  const chatInput = $('#chatInput');
  const chatSend = $('#chatSend');
  const chatMessages = $('#chatMessages');

  let chatOpen = false;
  let chatHistory = [];

  // Toggle chat
  function toggleChat(open) {
    chatOpen = typeof open === 'boolean' ? open : !chatOpen;
    chatWindow.classList.toggle('open', chatOpen);
    chatWindow.setAttribute('aria-hidden', !chatOpen);
    chatFab.classList.toggle('hidden', chatOpen);
    if (chatOpen) {
      if (chatHistory.length === 0) sendBotMessage(KNOWLEDGE_BASE.config.welcomeMessage);
      setTimeout(() => chatInput.focus(), 300);
    }
  }

  chatFab.addEventListener('click', () => toggleChat(true));
  chatClose.addEventListener('click', () => toggleChat(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && chatOpen) toggleChat(false);
  });

  // Clear chat
  chatClear.addEventListener('click', () => {
    chatHistory = [];
    chatMessages.innerHTML = '';
    sendBotMessage(KNOWLEDGE_BASE.config.welcomeMessage);
  });

  // Send message
  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage('user', text);
    chatInput.value = '';
    showTyping();
    const { min, max } = KNOWLEDGE_BASE.config.typingDelay;
    const delay = Math.random() * (max - min) + min;
    setTimeout(() => {
      hideTyping();
      const response = getResponse(text);
      sendBotMessage(response);
    }, delay);
  }

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSend();
  });

  function addMessage(role, text) {
    const msg = document.createElement('div');
    msg.className = `chat-msg chat-msg-${role}`;
    const time = now();
    msg.innerHTML = `
      <div class="msg-bubble">
        <div class="msg-text">${formatMsg(text)}</div>
        <div class="msg-time">${time}</div>
      </div>`;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatHistory.push({ role, text, time });
  }

  function sendBotMessage(text) {
    addMessage('bot', text);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function formatMsg(text) {
    // Escape first so user input can never inject markup,
    // then apply the bot's own lightweight markdown (bold + line breaks).
    return escapeHtml(text)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  // Typing indicator
  function showTyping() {
    const el = document.createElement('div');
    el.className = 'chat-msg chat-msg-bot typing-indicator';
    el.id = 'typingIndicator';
    el.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function hideTyping() {
    const el = $('#typingIndicator');
    if (el) el.remove();
  }

  /* ─── Response Engine (pattern matching) ─── */
  function getResponse(userInput) {
    const input = normalize(userInput);
    let bestMatch = null;
    let bestScore = 0;

    for (const intent of KNOWLEDGE_BASE.intents) {
      let score = 0;
      for (const keyword of intent.keywords) {
        if (input.includes(normalize(keyword))) {
          score += keyword.length; // longer keyword = more specific match
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = intent;
      }
    }

    return bestMatch ? bestMatch.response : KNOWLEDGE_BASE.config.fallbackMessage;
  }

  function normalize(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '')
      .trim();
  }

})();
