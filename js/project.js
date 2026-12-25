/**
 * project.js — Dedicated Case Study Page Logic
 * Reads ?id=<projectId> from URL and renders the full case study.
 */

(function () {
  'use strict';

  /* =====================================================
     1. Helpers
  ===================================================== */
  function qs(selector, root) { return (root || document).querySelector(selector); }
  function qsa(selector, root) { return Array.from((root || document).querySelectorAll(selector)); }

  /* =====================================================
     2. Scroll Progress Bar
  ===================================================== */
  (function initScrollProgress() {
    const bar = qs('#scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = total > 0 ? (window.scrollY / total * 100) + '%' : '0%';
    }, { passive: true });
  })();

  /* =====================================================
     3. Toast Notification
  ===================================================== */
  function showToast(msg) {
    const toast = qs('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('visible'), 2200);
  }

  /* =====================================================
     4. URL Parameter
  ===================================================== */
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id') || '';

  /* =====================================================
     5. Project Order (must match main.js)
  ===================================================== */
  const PROJECT_ORDER = ['qualitykiosk', 'elearning', 'ecommerce', 'govhub', 'corporate'];

  /* =====================================================
     6. Build HTML helpers
  ===================================================== */
  function buildFlowHtml(userFlows) {
    if (!userFlows || !userFlows.flowSteps) return '';

    const stepsHtml = userFlows.flowSteps.map((node, i) => `
      <div class="cs-flow-node ${i === 0 ? 'active-node' : ''}">
        <span class="cs-flow-node-step">${node.step}</span>
        <span class="cs-flow-node-title">${node.title}</span>
        <span class="cs-flow-node-desc">${node.desc}</span>
      </div>
      ${i < userFlows.flowSteps.length - 1 ? '<span class="cs-flow-connector">→</span>' : ''}
    `).join('');

    let nimbusCaards = '';
    if (userFlows.flows) {
      nimbusCaards = userFlows.flows.map(flow => {
        const screensHtml = flow.screens.map(sc => `
          <div class="cs-nimbus-screen-item ${sc.highlight ? 'highlight' : ''}">
            <div class="cs-nimbus-img-placeholder">
              <span class="cs-nimbus-img-icon">🖼</span>
              <span class="cs-nimbus-img-label">[ ${sc.label} ]</span>
            </div>
            <div class="cs-nimbus-screen-label">${sc.label}</div>
            <div class="cs-nimbus-screen-desc">${sc.desc}</div>
          </div>
        `).join('');

        const ideaHtml = flow.idea
          ? `<div class="cs-nimbus-idea-box">
               <span class="cs-nimbus-idea-label">✶ Idea I brought to the team</span>
               <p>${flow.idea}</p>
             </div>`
          : '';

        const skillsHtml = flow.skills.map(sk =>
          `<span class="cs-nimbus-skill-pill">${sk}</span>`
        ).join('');

        return `
          <div class="cs-nimbus-flow-card">
            <div class="cs-nimbus-flow-header">
              <span class="cs-nimbus-flow-num">${flow.num}</span>
              <div>
                <h4 class="cs-nimbus-flow-name">${flow.name}</h4>
                <div class="cs-nimbus-flow-skills">${skillsHtml}</div>
              </div>
            </div>
            <p class="cs-nimbus-flow-overview">${flow.overview}</p>
            <p class="cs-nimbus-flow-role"><strong>My Role:</strong> ${flow.role}</p>
            ${ideaHtml}
            <div class="cs-nimbus-screens-grid">${screensHtml}</div>
          </div>
        `;
      }).join('');
    }

    return `
      <div class="cs-flow-diagram">
        <div class="cs-flow-diagram-label">Platform Architecture — ${userFlows.flowSteps.length} Core Flows</div>
        <div class="cs-flow-steps-row">${stepsHtml}</div>
      </div>
      ${nimbusCaards}
    `;
  }

  function buildDecisionHtml(decisions) {
    if (!decisions || !decisions.decisions) return '';
    return `
      <div class="cs-decision-grid">
        ${decisions.decisions.map(d => `
          <div class="cs-decision-card">
            <div class="cs-decision-label">${d.label}</div>
            <div class="cs-decision-desc">${d.desc}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function escNl(str) {
    return str ? str.replace(/\n/g, '<br>') : '';
  }

  /* =====================================================
     7. Render Full Case Study
  ===================================================== */
  function renderCaseStudy(data) {
    if (!data) return;

    const s = data.sections;

    // Update page title
    document.title = `${data.title} — Ajay Sivakumar`;
    const pageTitleEl = qs('#page-title');
    if (pageTitleEl) pageTitleEl.textContent = document.title;

    const heroHtml = `
      <div class="cs-hero-banner">
        <div class="cs-hero-inner">
          <div class="cs-hero-kicker">
            <span class="cs-hero-kicker-dot"></span>
            <span>${data.number} · ${data.category}</span>
          </div>
          <h1 class="cs-hero-title">${data.title}</h1>
          <p class="cs-hero-tagline">${data.tagline}</p>
          <div class="cs-hero-meta-grid">
            <div class="cs-hero-meta-item">
              <span class="cs-hero-meta-label">Role</span>
              <span class="cs-hero-meta-value">${data.role}</span>
            </div>
            <div class="cs-hero-meta-item">
              <span class="cs-hero-meta-label">Company</span>
              <span class="cs-hero-meta-value">${data.company}</span>
            </div>
            <div class="cs-hero-meta-item">
              <span class="cs-hero-meta-label">Timeline</span>
              <span class="cs-hero-meta-value">${data.timeline}</span>
            </div>
            <div class="cs-hero-meta-item">
              <span class="cs-hero-meta-label">Platform</span>
              <span class="cs-hero-meta-value">${data.platform}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const sections = [
      { id: 'cs-s-01', num: '01', label: 'Overview',    content: `<p class="cs-section-para">${s.overview.content}</p>` },
      { id: 'cs-s-02', num: '02', label: 'Problem',     content: `<p class="cs-section-para">${escNl(s.problem.content)}</p>` },
      { id: 'cs-s-03', num: '03', label: 'Objectives',  content: `<p class="cs-section-para">${escNl(s.context.content)}</p>` },
      { id: 'cs-s-04', num: '04', label: 'My Role',     content: `<p class="cs-section-para">${escNl(s.role.content)}</p>` },
      { id: 'cs-s-05', num: '05', label: 'Process',     content: `<p class="cs-section-para">${escNl(s.process.content)}</p>` },
      { id: 'cs-s-06', num: '06', label: 'Research',    content: `<p class="cs-section-para">${escNl(s.research.content)}</p>` },
      {
        id: 'cs-s-07', num: '07', label: 'User Flows',
        content: `<p class="cs-section-para">${s.userFlows.content}</p>${buildFlowHtml(s.userFlows)}`
      },
      {
        id: 'cs-s-08', num: '08', label: 'Wireframes',
        content: `<p class="cs-section-para">${escNl(s.wireframes.content)}</p>
          <div class="cs-wireframe-box">
            <div class="cs-wireframe-header">
              <span>Structural Wireframe Blueprint</span>
              <span>Modular Component Architecture</span>
            </div>
            <div class="cs-wireframe-layout">
              <div class="cs-mock-sidebar">
                <div style="font-weight:600;margin-bottom:6px;">[Navigation Tree]</div>
                <div>• Primary Categories</div>
                <div>• Filter Accordions</div>
                <div>• Progress Indicator</div>
              </div>
              <div class="cs-mock-content">
                <div class="cs-mock-bar short"></div>
                <div class="cs-mock-bar medium"></div>
                <div class="cs-mock-blocks">
                  <div class="cs-mock-block">[Module Block A: Primary Data / Action Area]</div>
                  <div class="cs-mock-block">[Module Block B: Contextual Metadata]</div>
                </div>
                <div class="cs-mock-bar full"></div>
              </div>
            </div>
          </div>`
      },
      {
        id: 'cs-s-09', num: '09', label: 'Decisions',
        content: buildDecisionHtml(s.decisions)
      },
      { id: 'cs-s-10', num: '10', label: 'Challenges',  content: `<p class="cs-section-para">${escNl(s.challenges.content)}</p>` },
      { id: 'cs-s-11', num: '11', label: 'Final Notes',  content: `<p class="cs-section-para">${escNl(s.solution.content)}</p>` },
      {
        id: 'cs-s-12', num: '12', label: 'Outcome',
        content: `
          <div class="cs-notice-box">
            <div class="cs-notice-title">Integrity &amp; Confidentiality Notice</div>
            <p>Data and outcomes are verified against professional design practice. Metrics are non-invented and preserved for personal update.</p>
          </div>
          <p class="cs-section-para">${escNl(s.outcome.content)}</p>`
      }
    ];

    const tocItemsHtml = sections.map(sec => `
      <li class="cs-toc-list-item">
        <a href="#${sec.id}" data-target="${sec.id}">
          <span class="cs-toc-num">${sec.num}</span>
          <span>${sec.label}</span>
        </a>
      </li>
    `).join('');

    const sectionsHtml = sections.map(sec => `
      <section class="cs-section-block" id="${sec.id}">
        <h2 class="cs-section-heading">
          <span class="cs-section-num">${sec.num}</span>
          ${sec.label}
        </h2>
        ${sec.content}
      </section>
    `).join('');

    // Prev / Next
    const currentIdx = PROJECT_ORDER.indexOf(data.id);
    const prevId = currentIdx > 0 ? PROJECT_ORDER[currentIdx - 1] : null;
    const nextId = currentIdx < PROJECT_ORDER.length - 1 ? PROJECT_ORDER[currentIdx + 1] : null;
    const prevData = prevId && typeof caseStudiesData !== 'undefined' ? caseStudiesData[prevId] : null;
    const nextData = nextId && typeof caseStudiesData !== 'undefined' ? caseStudiesData[nextId] : null;

    const footerHtml = `
      <footer class="cs-project-footer">
        <div class="cs-project-footer-inner">
          <div>
            ${prevData
              ? `<div class="cs-project-footer-label">← Previous Project</div>
                 <a href="project.html?id=${prevId}" class="cs-project-nav-btn">← ${prevData.title.split('—')[0].trim()}</a>`
              : `<span></span>`}
          </div>
          <div style="text-align:right;">
            ${nextData
              ? `<div class="cs-project-footer-label">Next Project →</div>
                 <a href="project.html?id=${nextId}" class="cs-project-nav-btn">${nextData.title.split('—')[0].trim()} →</a>`
              : `<span></span>`}
          </div>
        </div>
      </footer>
    `;

    return `
      ${heroHtml}
      <div class="cs-page-layout">
        <!-- Sticky Sidebar TOC -->
        <aside class="cs-toc-sidebar" aria-label="Case study sections">
          <div class="cs-toc-sidebar-title">On this page</div>
          <ul class="cs-toc-list">
            ${tocItemsHtml}
          </ul>
        </aside>

        <!-- Main Content -->
        <div class="cs-main-content">
          ${sectionsHtml}
        </div>
      </div>
      ${footerHtml}
    `;
  }

  /* =====================================================
     8. TOC Scrollspy
  ===================================================== */
  function initScrollspy() {
    const sections = qsa('.cs-section-block');
    const tocLinks = qsa('.cs-toc-list-item a');

    if (!sections.length || !tocLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tocLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.target === id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(sec => observer.observe(sec));

    // Click smooth scroll
    tocLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* =====================================================
     9. Mobile TOC Toggle (Sections button in nav)
  ===================================================== */
  function initMobileToc() {
    const btn = qs('#toc-toggle-btn');
    const sidebar = qs('.cs-toc-sidebar');
    if (!btn || !sidebar) return;

    btn.addEventListener('click', () => {
      // On mobile, show/hide TOC as a dropdown overlay
      const isVisible = sidebar.style.display === 'block';
      if (window.innerWidth <= 900) {
        sidebar.style.display = isVisible ? 'none' : 'block';
        if (!isVisible) {
          sidebar.style.position = 'fixed';
          sidebar.style.top = '72px';
          sidebar.style.left = '0';
          sidebar.style.right = '0';
          sidebar.style.zIndex = '300';
          sidebar.style.borderRadius = '0';
          sidebar.style.borderLeft = 'none';
          sidebar.style.borderRight = 'none';
          sidebar.style.maxHeight = '60vh';
          sidebar.style.overflowY = 'auto';
          sidebar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
        } else {
          sidebar.removeAttribute('style');
        }
      }
    });

    // Close when clicking a TOC link on mobile
    qsa('.cs-toc-list-item a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          sidebar.removeAttribute('style');
        }
      });
    });
  }

  /* =====================================================
     10. Init
  ===================================================== */
  function init() {
    const loadingEl = qs('#project-loading');
    const contentEl = qs('#project-content');

    if (!projectId || typeof caseStudiesData === 'undefined') {
      if (loadingEl) loadingEl.innerHTML = `
        <div class="project-not-found">
          <h1>Project Not Found</h1>
          <p>The requested project could not be found.</p>
          <a href="index.html" class="cs-project-nav-btn">← Back to Portfolio</a>
        </div>`;
      return;
    }

    const data = caseStudiesData[projectId];

    if (!data) {
      if (loadingEl) loadingEl.innerHTML = `
        <div class="project-not-found">
          <h1>Project Not Found</h1>
          <p>No case study exists for <strong>${projectId}</strong>.</p>
          <a href="index.html" class="cs-project-nav-btn">← Back to Portfolio</a>
        </div>`;
      return;
    }

    // Render content
    if (contentEl) {
      contentEl.innerHTML = renderCaseStudy(data);
      contentEl.style.display = 'block';
    }
    if (loadingEl) loadingEl.style.display = 'none';

    // Init scroll & TOC behaviors
    initScrollspy();
    initMobileToc();
  }

  // Wait for DOM + main.js (caseStudiesData) to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
