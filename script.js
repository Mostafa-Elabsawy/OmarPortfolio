(() => {
  'use strict';

  /* ============================================
     DATA
  ============================================ */
const DATA = {
  skills: [
    {
      category: "Languages",
      items: [
        { name: "JavaScript (ES6)", level: 95 },
        { name: "Python", level: 85 },
        { name: "C++", level: 80 },
        { name: "SQL", level: 88 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 92 },
        { name: "Express.js", level: 94 },
        { name: "REST APIs", level: 95 },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MongoDB", level: 90 },
        { name: "SQL (Relational)", level: 88 },
      ],
    },
    {
      category: "Tools & Frontend",
      items: [
        { name: "Git", level: 92 },
        { name: "GitHub", level: 90 },
        { name: "Postman", level: 94 },
        { name: "Linux", level: 82 },
        { name: "React.js", level: 75 },
      ],
    },
  ],

  education: [
    {
      year: "2021 – 2026",
      degree: "Bachelor’s Degree in Computer Science and Engineering (CSE)",
      school: "Faculty of Electronic Engineering, Menoufia University",
      course: "Focused on foundational software engineering concepts including Object-Oriented Programming (OOP), Data Structures, Algorithms, and System Architecture.",
      badges: ["GPA: 3.4 / 4.0 (B+)", "CSE Discipline"],
    },
  ],

  projects: [
    {
      name: "E-Commerce REST API",
      glyph: "01",
      desc: "A scalable e-commerce infrastructure supporting complete product lifecycle operations, user shopping carts, and dynamic order processing pipelines.",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT Auth"],
      features: ["Secure user authorization", "Product inventory management APIs", "Shopping cart & order processing flows"],
    },
    {
      name: "Task Management REST API",
      glyph: "02",
      desc: "A performance-focused task coordination system featuring robust custom request data validation layers alongside optimized pagination and filtering.",
      tech: ["Node.js", "Express.js", "MongoDB", "Postman"],
      features: ["Secure token authentication", "Query result pagination & criteria filtering", "Strict request data validation checks"],
    },
  ],

  services: [
    { name: "REST API Development", desc: "Designing secure, well-structured endpoints tailored to explicit server data requirements following clean conventions." },
    { name: "MVC Architecture Design", desc: "Isolating data models, presentation layers, and application routing to keep structural business logic separate and easily testable." },
    { name: "Database Management", desc: "Modeling relational database sets or structural NoSQL (MongoDB) schemas for high integrity and predictable response latency." },
    { name: "API Verification & Testing", desc: "Authoring holistic validation scripts and payload assertion sequences within Postman to guarantee operational contract safety." },
    { name: "SOLID Implementation", desc: "Refactoring modular components against strict decoupling rules to construct maintainable codebases open to feature extensions." },
    { name: "Source Control Management", desc: "Enforcing clean distributed version control mechanics through organized branching workflows on Git and GitHub." },
  ],

  highlights: ["Engineered production-ready RESTful endpoints incorporating secure JWT workflows", "Maintained strong code quality compliance matching strict MVC layouts and SOLID abstractions", "Structured relational and NoSQL database layers around explicit data integrity checks", "Validated complete endpoint integration boundaries using automated Postman execution blocks"],

  stats: [
    { num: "1+", label: "Year of Backend Engineering Experience" },
    { num: "100%", label: "SOLID & Clean Code Oriented" },
    { num: "3.4", label: "Academic CSE Cumulative GPA" },
    { num: "3+", label: "End-to-End Projects Shipped" },
  ],

  contact: [
    { label: "Email", value: "the.omar.elbasty@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/omar-elbasty-775904406" },
    { label: "Location", value: "Shebin El-Kom, Menoufia, Egypt" },
  ],

  social: ["GH", "LI", "EM"],
};

  /* ============================================
     ICONS (inline SVG strings)
  ============================================ */
  const ICON = {
    check:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`,
    api:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8M12 8v8"/></svg>`,
    lock:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>`,
    db:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    plug:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2v6M15 2v6M7 8h10l-1 5a4 4 0 01-8 0L7 8zM12 17v5"/></svg>`,
    docker:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="8" rx="2"/><path d="M7 10V6h4v4M12 10V6h4v4"/></svg>`,
    cloud:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18H6a4 4 0 010-8 5.5 5.5 0 0110.9-1A4.5 4.5 0 0117 18z"/></svg>`,
    speed:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v3M4.2 6.2l2 2M2 13h3M19 13h3M17.8 8.2l2-2M12 13l4-4"/></svg>`,
    shield:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z"/></svg>`,
    mail:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
    phone:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 3a2 2 0 01-.5 2.1L8 10a16 16 0 006 6l1.2-1.3a2 2 0 012.1-.5c1 .4 2 .6 3 .7a2 2 0 011.7 2z"/></svg>`,
    linkedin:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/><path d="M10 9v12M10 13a4 4 0 018 0v8"/></svg>`,
    github:`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.9-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z"/></svg>`,
    pin:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    x:`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22H16.9l-5-6.5-5.7 6.5H2.9l8.1-9.3L2 2h6.6l4.5 6 5.8-6z"/></svg>`,
  };

  /* ============================================
     RENDER: HERO SERVER RACK + LOG
  ============================================ */
  function renderServerRack() {
    const rack = document.getElementById('serverRack');
    const units = [
      { name:'auth-service', pct:62 },
      { name:'payments-api', pct:81 },
      { name:'event-bus', pct:44 },
      { name:'cache-node-01', pct:93 },
    ];
    rack.innerHTML = units.map(u => `
      <div class="rack-unit">
        <span class="rack-led"></span>
        <span class="rack-name">${u.name}</span>
        <span class="rack-bar"><span class="rack-bar-fill" style="width:${u.pct}%"></span></span>
      </div>`).join('');
  }

  function renderServerLog() {
    const log = document.getElementById('serverLog');
    const routes = ['/api/v1/payments','/api/v1/auth/refresh','/api/v1/orders','/api/v1/webhooks/carrier','/api/v1/users/me','/api/v1/events'];
    const methods = ['GET','POST','PUT'];
    const lines = [];
    function pushLine() {
      const method = methods[Math.floor(Math.random()*methods.length)];
      const route = routes[Math.floor(Math.random()*routes.length)];
      const status = Math.random() > 0.06 ? 200 : 500;
      const ms = (Math.random()*180+15).toFixed(0);
      const el = document.createElement('div');
      el.innerHTML = `<span class="method">${method}</span> ${route} <span class="${status===200?'ok':''}">${status}</span> ${ms}ms`;
      log.prepend(el);
      while (log.children.length > 6) log.removeChild(log.lastChild);
    }
    for (let i=0;i<5;i++) pushLine();
    setInterval(pushLine, 1800);
  }

  /* ============================================
     RENDER: TYPING EFFECT
  ============================================ */
  function initTyping() {
    const target = document.getElementById('typingTarget');
    const words = ['scalable APIs','resilient systems','secure services','event-driven pipelines'];
    let wi = 0, ci = 0, deleting = false;
    function tick() {
      const word = words[wi];
      if (!deleting) {
        ci++;
        target.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; setTimeout(tick, 1600); return; }
      } else {
        ci--;
        target.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi+1) % words.length; }
      }
      setTimeout(tick, deleting ? 40 : 75);
    }
    tick();
  }

  /* ============================================
     RENDER: PARTICLES (canvas)
  ============================================ */
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function init() {
      resize();
      const count = Math.min(60, Math.floor(w/24));
      particles = Array.from({length: count}, () => ({
        x: Math.random()*w, y: Math.random()*h,
        r: Math.random()*1.8+0.6,
        vx: (Math.random()-0.5)*0.25,
        vy: (Math.random()-0.5)*0.25,
        o: Math.random()*0.5+0.15,
      }));
    }
    function draw() {
      ctx.clearRect(0,0,w,h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(74,222,128,${p.o})`;
        ctx.fill();
      });
      if (!reduced) requestAnimationFrame(draw);
    }
    init();
    draw();
    window.addEventListener('resize', () => init());
  }

  /* ============================================
     RENDER: ABOUT
  ============================================ */
  function renderAbout() {
    const hi = document.getElementById('aboutHighlights');
    hi.innerHTML = DATA.highlights.map(h => `
      <div class="highlight-item">${ICON.check}<span>${h}</span></div>
    `).join('');

    const stats = document.getElementById('aboutStats');
    stats.innerHTML = DATA.stats.map(s => `
      <div class="stat-card">
        <div class="stat-num" data-target="${s.num}">0</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
  }

  function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = el.getAttribute('data-target');
      const numMatch = target.match(/[\d.]+/);
      if (!numMatch) { el.textContent = target; return; }
      const num = parseFloat(numMatch[0]);
      const suffix = target.replace(numMatch[0], '');
      const isFloat = numMatch[0].includes('.');
      let cur = 0;
      const dur = 1400;
      const start = performance.now();
      function step(t) {
        const p = Math.min((t-start)/dur, 1);
        const eased = 1 - Math.pow(1-p, 3);
        cur = num * eased;
        el.textContent = (isFloat ? cur.toFixed(2) : Math.round(cur)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ============================================
     RENDER: EDUCATION
  ============================================ */
  function renderEducation() {
    const timeline = document.getElementById('educationTimeline');
    timeline.innerHTML = DATA.education.map(e => `
      <div class="education-card">
        <span class="education-marker"></span>
        <div class="education-year">${e.year}</div>
        <div class="education-degree">${e.degree}</div>
        <div class="education-school">${e.school}</div>
        <div class="education-course">${e.course}</div>
        <div class="education-badges">${e.badges.map(b => `<span class="tech-pill">${b}</span>`).join('')}</div>
      </div>
    `).join('');
  }

  /* ============================================
     RENDER: SKILLS
  ============================================ */
  function renderSkills() {
    const grid = document.getElementById('skillsCategories');
    grid.innerHTML = DATA.skills.map(cat => `
      <div class="skill-category">
        <div class="skill-category-title">${cat.category}</div>
        ${cat.items.map(item => `
          <div class="skill-row">
            <div class="skill-row-top"><span>${item.name}</span><span>${item.level}%</span></div>
            <div class="skill-bar"><div class="skill-bar-fill" data-level="${item.level}"></div></div>
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  function animateSkillBars() {
    document.querySelectorAll('.skill-bar-fill').forEach(el => {
      const level = el.getAttribute('data-level');
      requestAnimationFrame(() => { el.style.width = level + '%'; });
    });
  }

  /* ============================================
     RENDER: PROJECTS
  ============================================ */
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = DATA.projects.map(p => `
      <article class="project-card">
        <div class="project-media"><span class="project-glyph">${p.glyph}</span></div>
        <div class="project-body">
          <h3 class="project-name">${p.name}</h3>
          <p class="project-desc">${p.desc}</p>
          <div class="project-tech">${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}</div>
          <ul class="project-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
      </article>
    `).join('');
  }

  /* ============================================
     RENDER: SERVICES
  ============================================ */
  function renderServices() {
    const icons = [ICON.api, ICON.lock, ICON.db, ICON.plug, ICON.docker, ICON.cloud, ICON.speed, ICON.shield];
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = DATA.services.map((s,i) => `
      <div class="service-card">
        <div class="service-icon">${icons[i]}</div>
        <div class="service-name">${s.name}</div>
        <div class="service-desc">${s.desc}</div>
      </div>
    `).join('');
  }

  /* ============================================
     RENDER: CONTACT + FOOTER
  ============================================ */
  function renderContact() {
    const info = document.getElementById('contactInfo');
    const icons = [ICON.mail, ICON.linkedin, ICON.github, ICON.pin];
    info.innerHTML = DATA.contact.map((c,i) => `
      <div class="contact-item">
        <div class="contact-icon">${icons[i]}</div>
        <div>
          <div class="contact-label">${c.label}</div>
          <div class="contact-value">${c.value}</div>
        </div>
      </div>
    `).join('');
  }

  function renderSocialLinks(containerId) {
    const el = document.getElementById(containerId);
    const icons = { GH: ICON.github, LI: ICON.linkedin, X: ICON.x, EM: ICON.mail };
    el.innerHTML = DATA.social.map(s => `<a href="#" class="social-icon" onclick="return false;" aria-label="${s}">${icons[s]}</a>`).join('');
  }

  /* ============================================
     NAV BEHAVIOR
  ============================================ */
  function initNav() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    }));

    // active link + scroll progress
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const progress = document.getElementById('navProgress');

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (docHeight > 0 ? (scrollTop/docHeight)*100 : 0) + '%';

      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        if (scrollTop >= top) current = sec.id;
      });
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+current));

      document.getElementById('toTop').classList.toggle('show', scrollTop > 600);
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();

    document.getElementById('toTop').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  /* ============================================
     SCROLL REVEAL (Intersection Observer)
  ============================================ */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    let statsAnimated = false, skillsAnimated = false;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          if (entry.target.closest('#about') && !statsAnimated) {
            statsAnimated = true;
            setTimeout(animateCounters, 200);
          }
          if (entry.target.closest('#skills') && !skillsAnimated) {
            skillsAnimated = true;
            setTimeout(animateSkillBars, 200);
          }
        }
      });
    }, { threshold: 0.15 });

    els.forEach(el => io.observe(el));
  }

  /* ============================================
     RIPPLE EFFECT
  ============================================ */
  function initRipple() {
    document.querySelectorAll('.ripple').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.className = 'ripple-effect';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* ============================================
     CURSOR GLOW + PARALLAX
  ============================================ */
  function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ============================================
     CONTACT FORM VALIDATION
  ============================================ */
  function initForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');

    const validators = {
      name: v => v.trim().length >= 2 ? '' : 'Enter your name',
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email',
      subject: v => v.trim().length >= 3 ? '' : 'Subject is too short',
      message: v => v.trim().length >= 10 ? '' : 'Message should be at least 10 characters',
    };

    function showError(field, msg) {
      const input = form.elements[field];
      const errEl = form.querySelector(`.field-error[data-for="f${field}"]`);
      input.classList.toggle('invalid', !!msg);
      if (errEl) errEl.textContent = msg;
    }

    form.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('blur', () => {
        const msg = validators[input.name] ? validators[input.name](input.value) : '';
        showError(input.name, msg);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      Object.keys(validators).forEach(field => {
        const input = form.elements[field];
        const msg = validators[field](input.value);
        showError(field, msg);
        if (msg) valid = false;
      });
      if (!valid) return;

      const btn = form.querySelector('.form-submit');
      const label = document.getElementById('submitLabel');
      label.textContent = 'Sending...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        label.textContent = 'Send message';
        btn.style.opacity = '1';
        success.classList.add('show');
        form.reset();
        setTimeout(() => success.classList.remove('show'), 4000);
      }, 900);
    });
  }

  /* ============================================
     LOADER
  ============================================ */
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => document.getElementById('loader').classList.add('hide'), 500);
    });
    // fallback in case load already fired
    setTimeout(() => document.getElementById('loader').classList.add('hide'), 1800);
  }

  /* ============================================
     INIT
  ============================================ */
  function init() {
    document.getElementById('year').textContent = new Date().getFullYear();

    renderServerRack();
    renderServerLog();
    renderAbout();
    renderEducation();
    renderServices();
    renderSkills();
    renderProjects();
    renderContact();
    renderSocialLinks('heroSocial');
    renderSocialLinks('footerSocial');

    initTyping();
    initParticles();
    initNav();
    initReveal();
    initRipple();
    initCursorGlow();
    initForm();
    initLoader();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
