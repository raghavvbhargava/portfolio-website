/* ============================================
   RETRO VINTAGE PORTFOLIO — INTERACTIVE JS
   Raghav Bhargava | Data-Driven from config.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==============================
  // POPULATE ALL CONTENT FROM CONFIG
  // ==============================
  function populateFromConfig() {
    // ── Nav Logo ──
    const navLogo = document.getElementById('nav-logo');
    const parts = CONFIG.initials.split('.');
    navLogo.innerHTML = parts[0] + '<span>.</span>' + (parts[1] || '');

    // ── Hero ──
    document.getElementById('hero-name').textContent = CONFIG.name.toUpperCase();
    document.getElementById('hero-title').textContent = CONFIG.title;
    const profileImg = document.getElementById('profile-img');
    profileImg.src = CONFIG.profileImage;
    profileImg.alt = CONFIG.name + ' — Profile Photo';
    document.getElementById('cv-btn').href = CONFIG.cvFile;

    // ── About Terminal ──
    const aboutTerminal = document.getElementById('about-terminal');
    let aboutHTML = `<p><span class="prompt">raghav@dev:~$</span> <span class="command">cat about.txt</span></p>`;
    CONFIG.about.bio.forEach(paragraph => {
      aboutHTML += `<span class="output">${paragraph}</span><span class="output">&nbsp;</span>`;
    });
    aboutHTML += `<p><span class="prompt">raghav@dev:~$</span> <span class="command">echo $INTERESTS</span></p>`;
    aboutHTML += `<span class="output">${CONFIG.about.interests.join(' • ')}</span>`;
    aboutHTML += `<span class="output">&nbsp;</span>`;
    aboutHTML += `<p><span class="prompt">raghav@dev:~$</span> <span class="command">cat contact.txt</span></p>`;
    aboutHTML += `<span class="output">📧 ${CONFIG.email}</span>`;
    if (CONFIG.phone) {
      aboutHTML += `<span class="output">📱 ${CONFIG.phone}</span>`;
    }
    if (CONFIG.location) {
      aboutHTML += `<span class="output">📍 ${CONFIG.location}</span>`;
    }
    if (CONFIG.openToWork) {
      aboutHTML += `<span class="output" style="color: var(--neon-green);">⚡ STATUS: Open to Opportunities (Winter Internship Jan-July 2027)</span>`;
    }
    aboutTerminal.innerHTML = aboutHTML;

    // ── Education Timeline ──
    const timeline = document.getElementById('education-timeline');
    timeline.innerHTML = CONFIG.education.map(edu => `
      <div class="timeline-item">
        <span class="timeline-year">${edu.year}</span>
        <div class="timeline-degree">${edu.degree}</div>
        <div class="timeline-detail">${edu.detail}</div>
        ${edu.extra ? `<div class="timeline-detail" style="color: var(--text-dim); font-size: 16px; margin-top: 4px;">${edu.extra}</div>` : ''}
      </div>
    `).join('');

    // ── Skills Grid ──
    const skillsGrid = document.getElementById('skills-grid');
    const skillCategories = [
      { key: 'languages',  title: '⌨ LANGUAGES',            type: 'bars' },
      { key: 'frameworks', title: '⚙ FRAMEWORKS & LIBRARIES', type: 'bars' },
      { key: 'databases',  title: '🗄 DATABASES & TOOLS',     type: 'bars' },
      { key: 'concepts',   title: '🧠 CORE CONCEPTS',         type: 'tags' }
    ];

    skillsGrid.innerHTML = skillCategories.map(cat => {
      if (cat.type === 'tags') {
        return `
          <div class="skill-category">
            <h3 class="skill-cat-title">${cat.title}</h3>
            <div class="tech-tags">
              ${CONFIG.skills[cat.key].map(c => `<span class="tech-tag">${c}</span>`).join('')}
            </div>
          </div>`;
      }
      return `
        <div class="skill-category">
          <h3 class="skill-cat-title">${cat.title}</h3>
          ${CONFIG.skills[cat.key].map(skill => {
            const barClass = skill.color === 'green' ? ' green' : skill.color === 'blue' ? ' blue' : '';
            return `
              <div class="skill-item">
                <div class="skill-name">${skill.name} <span>${skill.level}%</span></div>
                <div class="skill-bar-outer"><div class="skill-bar-inner${barClass}" data-width="${skill.level}"></div></div>
              </div>`;
          }).join('')}
        </div>`;
    }).join('');

    // ── Projects Grid ──
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = CONFIG.projects.map((proj, i) => `
      <div class="project-card">
        <div class="project-card-header">
          <span class="project-number">[PROJECT_${String(i + 1).padStart(2, '0')}]</span>
          <h3 class="project-name">${proj.name}</h3>
        </div>
        <div class="project-card-body">
          <ul class="project-desc">
            ${proj.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
          <div class="project-tech">
            ${proj.tech.map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');

    // ── LeetCode Profile Link ──
    document.getElementById('leetcode-profile-link').innerHTML =
      `<a href="${CONFIG.leetcode.profileUrl}" target="_blank" rel="noopener">→ View Full Profile on LeetCode</a>`;

    // ── Internships ──
    const internContainer = document.getElementById('internship-container');
    internContainer.innerHTML = CONFIG.internships.map(intern => `
      <div class="internship-card">
        <div class="terminal-window">
          <div class="terminal-header">
            <span class="terminal-dot red"></span>
            <span class="terminal-dot yellow"></span>
            <span class="terminal-dot green"></span>
            <span class="terminal-title">internship.log</span>
          </div>
          <div class="terminal-body">
            <p><span class="prompt">role:</span> <span class="command">${intern.role}</span></p>
            <p><span class="prompt">org:</span> <span class="command">${intern.org}</span></p>
            <p><span class="prompt">period:</span> <span class="command">${intern.period}</span></p>
            <span class="output">&nbsp;</span>
            <p><span class="prompt">raghav@work:~$</span> <span class="command">cat tasks.log</span></p>
            ${intern.bullets.map(b => `<span class="output">> ${b}</span><span class="output">&nbsp;</span>`).join('')}
            <div class="project-tech" style="margin-top: 12px;">
              ${intern.tech.map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `).join('');

    // ── Achievements ──
    const achieveGrid = document.getElementById('achievements-grid');
    achieveGrid.innerHTML = CONFIG.achievements.map(a => `
      <div class="achievement-card">
        <span class="achievement-icon">${a.emoji}</span>
        <h3 class="achievement-title">${a.title}</h3>
        <p class="achievement-desc">${a.desc}</p>
      </div>
    `).join('');

    // ── Contact & Socials ──
    const contactEmail = document.getElementById('contact-email');
    contactEmail.href = `mailto:${CONFIG.email}`;
    contactEmail.textContent = CONFIG.email;

    const contactCta = document.getElementById('contact-cta');
    contactCta.href = `mailto:${CONFIG.email}`;

    const socialsContainer = document.getElementById('social-links-container');
    socialsContainer.innerHTML = CONFIG.socials.map((s, i) => `
      <a href="${s.url}" target="${/^(mailto|tel):/.test(s.url) ? '_self' : '_blank'}" rel="noopener" class="social-link" id="social-${s.name.toLowerCase().replace(/\s+/g, '-')}">
        <svg viewBox="0 0 24 24"><path d="${s.icon}"/></svg>
        ${s.name}
      </a>
    `).join('') + `
      <a href="${CONFIG.cvFile}" target="_blank" rel="noopener" class="social-link" id="social-cv">
        <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/></svg>
        Resume / CV
      </a>`;

    // ── Footer ──
    document.getElementById('footer-name').textContent = CONFIG.name;

    // ── Boot Screen ──
    const bootContainer = document.getElementById('boot-lines-container');
    bootContainer.innerHTML = CONFIG.bootLines.map((line, i) => {
      let extraClass = '';
      let content = line.text;
      if (line.type === 'final') {
        content += '<span class="boot-cursor"></span>';
      }
      return `<div class="boot-line" id="b${i + 1}">${content}</div>`;
    }).join('');
  }

  // Run population
  populateFromConfig();


  // ==============================
  // BOOT SEQUENCE ANIMATION
  // ==============================
  const bootScreen = document.getElementById('boot-screen');
  const skipBtn = document.getElementById('skip-boot');
  const navbar = document.getElementById('navbar');
  const bootLines = bootScreen.querySelectorAll('.boot-line');
  let bootCompleted = false;
  let bootTimeouts = [];

  function showBootLine(index, delay) {
    const timeout = setTimeout(() => {
      if (bootCompleted) return;
      if (bootLines[index]) {
        bootLines[index].classList.add('visible');
      }
    }, delay);
    bootTimeouts.push(timeout);
  }

  function endBoot() {
    if (bootCompleted) return;
    bootCompleted = true;
    bootTimeouts.forEach(clearTimeout);
    bootScreen.classList.add('fade-out');
    navbar.classList.remove('hidden');
    document.body.style.overflow = '';
    setTimeout(() => {
      bootScreen.style.display = 'none';
      startTyping();
      initScrollAnimations();
    }, 800);
  }

  document.body.style.overflow = 'hidden';

  const delays = [200, 500, 700, 1000, 1400, 1800, 2200, 2600, 3000, 3300, 3600];
  bootLines.forEach((_, i) => {
    showBootLine(i, delays[i] || 3600 + (i * 300));
  });

  bootTimeouts.push(setTimeout(endBoot, 4800));

  skipBtn.addEventListener('click', endBoot);
  document.addEventListener('keydown', (e) => {
    if (!bootCompleted) endBoot();
  });


  // ==============================
  // TYPEWRITER EFFECT
  // ==============================
  const typedElement = document.getElementById('typed-text');
  const phrases = CONFIG.typedRoles;
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeDelay = 80;

  function startTyping() {
    typeCharacter();
  }

  function typeCharacter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeDelay = 40;
    } else {
      typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeDelay = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeDelay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeDelay = 500;
    }

    setTimeout(typeCharacter, typeDelay);
  }


  // ==============================
  // SCROLL-TRIGGERED ANIMATIONS
  // ==============================
  function initScrollAnimations() {
    const sections = document.querySelectorAll('.section-hidden');
    const skillBars = document.querySelectorAll('.skill-bar-inner');
    let skillsAnimated = false;

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');

          if (entry.target.id === 'skills' && !skillsAnimated) {
            skillsAnimated = true;
            skillBars.forEach((bar, i) => {
              setTimeout(() => {
                bar.style.width = bar.dataset.width + '%';
              }, i * 100);
            });
          }

          sectionObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => sectionObserver.observe(section));
  }


  // ==============================
  // SMOOTH SCROLL NAVIGATION
  // ==============================
  const navLinks = document.querySelectorAll('.nav-links a');
  const allSections = document.querySelectorAll('section[id]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        const navHeight = navbar.offsetHeight;
        const targetPos = targetSection.offsetTop - navHeight - 10;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
      document.getElementById('nav-links').classList.remove('open');
      document.getElementById('hamburger').classList.remove('active');
    });
  });

  // Active nav link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 200;

    allSections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });


  // ==============================
  // HAMBURGER MENU (Mobile)
  // ==============================
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksList.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinksList.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinksList.classList.remove('open');
    }
  });


  // ==============================
  // CURSOR TRAIL (Desktop Only)
  // ==============================
  if (window.matchMedia('(pointer: fine)').matches) {
    const dots = [
      document.getElementById('cursor-dot-1'),
      document.getElementById('cursor-dot-2'),
      document.getElementById('cursor-dot-3')
    ];

    const dotPositions = dots.map(() => ({ x: 0, y: 0 }));
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dots.forEach(dot => dot.style.opacity = '1');
    });

    document.addEventListener('mouseleave', () => {
      dots.forEach(dot => dot.style.opacity = '0');
    });

    function animateCursor() {
      dotPositions.forEach((pos, i) => {
        const target = i === 0 ? { x: mouseX, y: mouseY } : dotPositions[i - 1];
        const speed = 0.15 - (i * 0.03);
        pos.x += (target.x - pos.x) * speed;
        pos.y += (target.y - pos.y) * speed;

        dots[i].style.left = pos.x - 3 + 'px';
        dots[i].style.top = pos.y - 3 + 'px';
        dots[i].style.opacity = (1 - i * 0.3);
        dots[i].style.width = (6 - i * 1.5) + 'px';
        dots[i].style.height = (6 - i * 1.5) + 'px';
      });

      requestAnimationFrame(animateCursor);
    }

    animateCursor();
  }


  // ==============================
  // NAVBAR SHOW/HIDE ON SCROLL
  // ==============================
  let lastScrollY = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (bootCompleted) {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.classList.add('hidden');
          } else {
            navbar.classList.remove('hidden');
          }
          lastScrollY = currentScrollY;
        }
        ticking = false;
      });
      ticking = true;
    }
  });


  // ==============================
  // LEETCODE LIVE STATS
  // ==============================
  const lcUsername = CONFIG.leetcode.username;

  async function fetchLeetCodeStats() {
    const contentDiv = document.getElementById('leetcode-content');

    try {
      const response = await fetch(`https://leetcode-stats-api.herokuapp.com/${lcUsername}`);
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      if (data.status === 'error') throw new Error(data.message || 'User not found');
      renderLeetCodeStats(contentDiv, data);
    } catch (error) {
      console.warn('LeetCode API error, trying fallback...', error);
      tryFallbackAPI(contentDiv);
    }
  }

  async function tryFallbackAPI(contentDiv) {
    try {
      const response = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${lcUsername}`);
      if (!response.ok) throw new Error('Fallback API failed');
      const data = await response.json();

      const solvedResp = await fetch(`https://alfa-leetcode-api.onrender.com/${lcUsername}/solved`);
      const solvedData = solvedResp.ok ? await solvedResp.json() : {};

      const merged = {
        totalSolved: solvedData.solvedProblem || data.totalSolved || 0,
        easySolved: solvedData.easySolved || data.easySolved || 0,
        mediumSolved: solvedData.mediumSolved || data.mediumSolved || 0,
        hardSolved: solvedData.hardSolved || data.hardSolved || 0,
        totalQuestions: data.totalQuestions || 3000
      };

      renderLeetCodeStats(contentDiv, merged);
    } catch (err) {
      console.warn('All LeetCode APIs failed:', err);
      contentDiv.innerHTML = `
        <div class="leetcode-stats">
          <div class="lc-stat" style="grid-column: span 4;">
            <span class="lc-stat-label" style="font-size: 18px;">
              ⚠ Could not fetch live stats.
              <a href="${CONFIG.leetcode.profileUrl}" target="_blank" rel="noopener" style="color: var(--amber); text-decoration: underline;">
                View on LeetCode →
              </a>
            </span>
          </div>
        </div>`;
    }
  }

  function renderLeetCodeStats(container, data) {
    const totalSolved = data.totalSolved || 0;
    const easySolved = data.easySolved || 0;
    const mediumSolved = data.mediumSolved || 0;
    const hardSolved = data.hardSolved || 0;
    const totalQuestions = data.totalQuestions || 3000;

    const easyPct = totalSolved > 0 ? ((easySolved / totalSolved) * 100) : 0;
    const mediumPct = totalSolved > 0 ? ((mediumSolved / totalSolved) * 100) : 0;
    const hardPct = totalSolved > 0 ? ((hardSolved / totalSolved) * 100) : 0;

    container.innerHTML = `
      <div class="leetcode-stats">
        <div class="lc-stat">
          <span class="lc-stat-number total">${totalSolved}</span>
          <span class="lc-stat-label">Total</span>
        </div>
        <div class="lc-stat">
          <span class="lc-stat-number easy">${easySolved}</span>
          <span class="lc-stat-label">Easy</span>
        </div>
        <div class="lc-stat">
          <span class="lc-stat-number medium">${mediumSolved}</span>
          <span class="lc-stat-label">Medium</span>
        </div>
        <div class="lc-stat">
          <span class="lc-stat-number hard">${hardSolved}</span>
          <span class="lc-stat-label">Hard</span>
        </div>
      </div>
      <div class="leetcode-bar">
        <div class="lc-bar-easy" style="width: ${easyPct}%;" title="Easy: ${easySolved}"></div>
        <div class="lc-bar-medium" style="width: ${mediumPct}%;" title="Medium: ${mediumSolved}"></div>
        <div class="lc-bar-hard" style="width: ${hardPct}%;" title="Hard: ${hardSolved}"></div>
      </div>
      <div class="leetcode-link">Solved ${totalSolved} / ${totalQuestions} problems</div>`;

    animateCounters();
  }

  function animateCounters() {
    const counters = document.querySelectorAll('.lc-stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.textContent, 10);
      if (isNaN(target) || target === 0) return;

      let current = 0;
      const increment = Math.max(1, Math.floor(target / 40));
      const duration = 1200;
      const stepTime = duration / (target / increment);

      counter.textContent = '0';

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = current;
      }, stepTime);
    });
  }

  fetchLeetCodeStats();


  // ==============================
  // GLITCH ON HOVER FOR TITLES
  // ==============================
  const sectionTitles = document.querySelectorAll('.section-title');
  sectionTitles.forEach(title => {
    title.addEventListener('mouseenter', () => {
      title.style.animation = 'glitch 0.3s ease, glitchSkew 0.3s ease';
      setTimeout(() => { title.style.animation = ''; }, 300);
    });
  });


  // ==============================
  // PROJECT CARD TILT EFFECT
  // ==============================
  if (window.matchMedia('(pointer: fine)').matches) {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }


  // ==============================
  // EASTER EGG — KONAMI CODE
  // ==============================
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (bootCompleted) {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          konamiIndex = 0;
          activateEasterEgg();
        }
      } else {
        konamiIndex = 0;
      }
    }
  });

  function activateEasterEgg() {
    const colors = ['#f5a623', '#39ff14', '#00d4ff', '#b7410e', '#ff5f56'];
    let i = 0;
    const interval = setInterval(() => {
      document.body.style.borderTop = `4px solid ${colors[i % colors.length]}`;
      i++;
      if (i > 20) {
        clearInterval(interval);
        document.body.style.borderTop = 'none';
      }
    }, 100);
  }

});
