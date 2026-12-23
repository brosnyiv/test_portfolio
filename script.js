/* ==========================================================================
   BROSNY — Editorial Computer Scientist Portfolio Interactions
   Clean Vanilla JS · 60fps scroll choreography · Accessible drawer & filters
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Case Study Data (Edit here to personalize project deep-dives)
     -------------------------------------------------------------------------- */
  const CASE_STUDIES = {
    kestrel: {
      meta: '01 / Distributed Systems · 2026',
      title: 'Kestrel Consensus Engine',
      lead:
        'A deterministic Raft-based replicated state machine designed to serve mission-critical configuration, leader leases, and distributed locks with predictable tail latencies under partial network failures.',
      kpis: [
        { value: '1.2M', label: 'Throughput (ops/s)' },
        { value: '4.6ms', label: 'P99 Commit Latency' },
        { value: '0', label: 'Linearizability Bugs' }
      ],
      problem:
        'Existing metadata clusters suffered latency spikes during leader failover and snapshot compaction. Under asymmetric packet loss, aggressive election timeouts caused unnecessary churn across geographically separated availability zones.',
      architecture: `
        <svg viewBox="0 0 640 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kestrel consensus pipeline architecture">
          <g font-family="JetBrains Mono, monospace" font-size="10" fill="#585047">
            <rect x="12" y="42" width="110" height="62" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="67" y="68" text-anchor="middle" fill="#1F1B17" font-weight="500">Client RPC</text>
            <text x="67" y="86" text-anchor="middle">gRPC / Batch</text>

            <line x1="122" y1="73" x2="162" y2="73" stroke="#6E5A44" stroke-width="1.4"/>
            <polygon points="162,73 155,69 155,77" fill="#6E5A44"/>

            <rect x="164" y="28" width="142" height="90" rx="3" fill="#FAF9F6" stroke="#6E5A44"/>
            <text x="235" y="56" text-anchor="middle" fill="#1F1B17" font-weight="500">Raft Leader Core</text>
            <text x="235" y="75" text-anchor="middle">Pre-Vote + Lease</text>
            <text x="235" y="93" text-anchor="middle">Zero-Copy Log</text>

            <line x1="306" y1="54" x2="352" y2="42" stroke="#6E5A44" stroke-width="1.2"/>
            <line x1="306" y1="92" x2="352" y2="104" stroke="#6E5A44" stroke-width="1.2"/>

            <rect x="354" y="16" width="120" height="48" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="414" y="38" text-anchor="middle" fill="#1F1B17">Follower A</text>
            <text x="414" y="53" text-anchor="middle">io_uring WAL</text>

            <rect x="354" y="84" width="120" height="48" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="414" y="106" text-anchor="middle" fill="#1F1B17">Follower B</text>
            <text x="414" y="121" text-anchor="middle">io_uring WAL</text>

            <line x1="474" y1="40" x2="514" y2="62" stroke="#6E5A44" stroke-width="1.2" stroke-dasharray="3 3"/>
            <line x1="474" y1="108" x2="514" y2="84" stroke="#6E5A44" stroke-width="1.2" stroke-dasharray="3 3"/>

            <rect x="516" y="42" width="112" height="62" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="572" y="68" text-anchor="middle" fill="#1F1B17" font-weight="500">State Machine</text>
            <text x="572" y="86" text-anchor="middle">MVCC Snapshot</text>
          </g>
        </svg>
      `,
      decisions: [
        'Adopted Rust with io_uring asynchronous WAL flushes to avoid thread-pool context switching on NVMe storage.',
        'Implemented Pre-Vote and Check-Quorum extensions to neutralize disruptive elections from partitioned nodes.',
        'Validated edge cases using a deterministic single-threaded simulation harness executing 100k+ seeded failure schedules.'
      ],
      stack: ['Rust', 'Raft', 'gRPC', 'io_uring', 'Deterministic Simulation', 'TLA+']
    },
    vellum: {
      meta: '02 / Applied Machine Learning · 2025',
      title: 'Vellum Inference Runtime',
      lead:
        'A high-efficiency model serving runtime engineered for enterprise LLM deployments, pairing continuous iteration-level batching with paged KV-cache memory allocation and INT8 quantized kernels.',
      kpis: [
        { value: '3.1×', label: 'Token Throughput' },
        { value: '−44%', label: 'GPU Memory Footprint' },
        { value: '62ms', label: 'Time to First Token' }
      ],
      problem:
        'Static batching left GPUs severely underutilized during heterogeneous prompt lengths while naive contiguous KV-cache reservations caused early OOM rejections under bursty traffic.',
      architecture: `
        <svg viewBox="0 0 640 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vellum inference runtime architecture">
          <g font-family="JetBrains Mono, monospace" font-size="10" fill="#585047">
            <rect x="12" y="44" width="112" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="68" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">Token Router</text>
            <text x="68" y="87" text-anchor="middle">Prefix Hashing</text>

            <line x1="124" y1="74" x2="158" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <polygon points="158,74 151,70 151,78" fill="#6E5A44"/>

            <rect x="160" y="32" width="144" height="84" rx="3" fill="#FAF9F6" stroke="#6E5A44"/>
            <text x="232" y="60" text-anchor="middle" fill="#1F1B17" font-weight="500">Continuous Scheduler</text>
            <text x="232" y="79" text-anchor="middle">Iteration Batching</text>
            <text x="232" y="96" text-anchor="middle">SLA Queue Weights</text>

            <line x1="304" y1="74" x2="342" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <polygon points="342,74 335,70 335,78" fill="#6E5A44"/>

            <rect x="344" y="20" width="136" height="50" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="412" y="43" text-anchor="middle" fill="#1F1B17">Paged KV Pool</text>
            <text x="412" y="58" text-anchor="middle">Block Table Alloc</text>

            <rect x="344" y="80" width="136" height="50" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="412" y="103" text-anchor="middle" fill="#1F1B17">INT8 CUDA Kernels</text>
            <text x="412" y="118" text-anchor="middle">Fused Attention</text>

            <line x1="480" y1="74" x2="516" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <polygon points="516,74 509,70 509,78" fill="#6E5A44"/>

            <rect x="518" y="44" width="110" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="573" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">SSE Stream</text>
            <text x="573" y="87" text-anchor="middle">Detokenizer</text>
          </g>
        </svg>
      `,
      decisions: [
        'Replaced static memory slices with non-contiguous paged KV blocks, eliminating internal fragmentation and doubling effective concurrency.',
        'Integrated prefix-aware cache routing so repeated corporate system prompts share prefilled attention states.',
        'Built an automated regression suite comparing perplexity and exact-match accuracy across FP16 and INT8 builds before promotion.'
      ],
      stack: ['C++20', 'CUDA', 'Python', 'PyTorch', 'Triton', 'Prometheus']
    },
    meridian: {
      meta: '03 / Compilers & Tooling · 2025',
      title: 'Meridian Query Compiler',
      lead:
        'A vectorized analytical query compiler that lowers declarative SQL statements into typed columnar bytecode with cost-based join reordering, late materialization, and predicate pushdown.',
      kpis: [
        { value: '−61%', label: 'Data Scan Volume' },
        { value: '4.2×', label: 'Join Speedup' },
        { value: '18ms', label: 'Median Plan Time' }
      ],
      problem:
        'Row-oriented interpreters bottlenecked analytical dashboards on branch mispredictions and repeated allocations when scanning billions of telemetry rows.',
      architecture: `
        <svg viewBox="0 0 640 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meridian query compiler pipeline">
          <g font-family="JetBrains Mono, monospace" font-size="10" fill="#585047">
            <rect x="12" y="44" width="102" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="63" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">SQL Parser</text>
            <text x="63" y="87" text-anchor="middle">Typed AST</text>

            <line x1="114" y1="74" x2="144" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="146" y="34" width="132" height="80" rx="3" fill="#FAF9F6" stroke="#6E5A44"/>
            <text x="212" y="61" text-anchor="middle" fill="#1F1B17" font-weight="500">Logical Optimizer</text>
            <text x="212" y="79" text-anchor="middle">Predicate Pushdown</text>
            <text x="212" y="96" text-anchor="middle">CSE &amp; Projection</text>

            <line x1="278" y1="74" x2="308" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="310" y="34" width="136" height="80" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="378" y="61" text-anchor="middle" fill="#1F1B17" font-weight="500">Cost-Based Planner</text>
            <text x="378" y="79" text-anchor="middle">DP Join Order</text>
            <text x="378" y="96" text-anchor="middle">Cardinality Hist</text>

            <line x1="446" y1="74" x2="476" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="478" y="44" width="150" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="553" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">Vectorized Exec</text>
            <text x="553" y="87" text-anchor="middle">Apache Arrow / LLVM</text>
          </g>
        </svg>
      `,
      decisions: [
        'Processed data in cache-friendly 2,048-row Arrow batches rather than row-by-row virtual iterator calls.',
        'Used dynamic programming with cardinality histograms for optimal join ordering on multi-table analytical queries.',
        'Added explain-plan visualizer output so engineers could audit pushdown effectiveness directly in CI.'
      ],
      stack: ['Rust', 'LLVM', 'Apache Arrow', 'Parquet', 'SQL AST', 'SIMD']
    },
    atlas: {
      meta: '04 / Observability Infrastructure · 2024',
      title: 'Atlas Observability Grid',
      lead:
        'A lightweight Kubernetes telemetry daemon leveraging kernel-space eBPF probes to capture HTTP/gRPC latency distributions, TCP retransmits, and DNS timeouts without application instrumentation.',
      kpis: [
        { value: '<0.8%', label: 'Host CPU Overhead' },
        { value: '18M', label: 'Spans Ingested / min' },
        { value: '−70%', label: 'MTTR Improvement' }
      ],
      problem:
        'Polyglot microservices made SDK-based tracing inconsistent and expensive to maintain, leaving blind spots during cross-service tail latency incidents.',
      architecture: `
        <svg viewBox="0 0 640 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atlas eBPF observability grid architecture">
          <g font-family="JetBrains Mono, monospace" font-size="10" fill="#585047">
            <rect x="12" y="34" width="132" height="80" rx="3" fill="#FAF9F6" stroke="#6E5A44"/>
            <text x="78" y="61" text-anchor="middle" fill="#1F1B17" font-weight="500">Linux Kernel</text>
            <text x="78" y="79" text-anchor="middle">eBPF Socket Probes</text>
            <text x="78" y="96" text-anchor="middle">Ring Buffer</text>

            <line x1="144" y1="74" x2="180" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="182" y="44" width="128" height="60" rx="3" fill="#F5F4F0" stroke="#CFC3AF"/>
            <text x="246" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">Go Node Agent</text>
            <text x="246" y="87" text-anchor="middle">K8s Enricher</text>

            <line x1="310" y1="74" x2="346" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="348" y="44" width="126" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="411" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">Batch Collector</text>
            <text x="411" y="87" text-anchor="middle">OTLP / Zstd</text>

            <line x1="474" y1="74" x2="510" y2="74" stroke="#6E5A44" stroke-width="1.4"/>
            <rect x="512" y="44" width="116" height="60" rx="3" fill="#FAF9F6" stroke="#CFC3AF"/>
            <text x="570" y="70" text-anchor="middle" fill="#1F1B17" font-weight="500">ClickHouse</text>
            <text x="570" y="87" text-anchor="middle">Trace Rollups</text>
          </g>
        </svg>
      `,
      decisions: [
        'Performed pre-aggregation of HDR histograms inside kernel per-CPU maps to minimize ring-buffer wakeups.',
        'Compressed outbound OTLP batches with Zstandard before shipping to ClickHouse, lowering egress costs by 54%.',
        'Enforced strict cgroup memory ceilings so telemetry collection never contended with production containers.'
      ],
      stack: ['Go', 'eBPF', 'C', 'ClickHouse', 'OpenTelemetry', 'Kubernetes']
    }
  };

  const PROJECT_ORDER = Object.keys(CASE_STUDIES);

  /* --------------------------------------------------------------------------
     1. Intro Curtain & Ready Trigger
     -------------------------------------------------------------------------- */
  const curtain = document.getElementById('introCurtain');
  const startExperience = () => {
    if (prefersReducedMotion || !curtain) {
      document.body.classList.add('is-ready');
      curtain?.remove();
      return;
    }

    setTimeout(() => {
      curtain.classList.add('is-done');
      document.body.classList.add('is-ready');
    }, 520);

    setTimeout(() => {
      curtain.remove();
    }, 1300);
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', startExperience, { once: true });
  } else {
    startExperience();
  }

  /* --------------------------------------------------------------------------
     2. Sticky Header, Scroll Progress, Parallax & Timeline Rail
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timelineProgress');

  let scrollTicking = false;

  const updateScrollEffects = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${ratio * 100}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 36);
    }

    if (!prefersReducedMotion && window.innerWidth > 1024) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        const offset = Math.max(-60, Math.min(60, scrollY * speed));
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.72;
      const progress = Math.max(0, Math.min(1, (viewportMid - rect.top) / rect.height));
      timelineProgress.style.height = `${progress * 100}%`;
    }

    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* --------------------------------------------------------------------------
     3. Active Navigation Sliding Indicator
     -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const navIndicator = document.getElementById('navIndicator');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const moveNavIndicator = (link) => {
    if (!navIndicator || !link) {
      if (navIndicator) navIndicator.style.opacity = '0';
      return;
    }
    const parentRect = link.parentElement.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
    navIndicator.style.opacity = '1';
  };

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.dataset.nav === id;
          link.classList.toggle('is-active', isMatch);
          if (isMatch) moveNavIndicator(link);
        });
      });
    },
    { rootMargin: '-38% 0px -55% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));
  window.addEventListener('resize', () => {
    const active = document.querySelector('.site-nav__link.is-active');
    if (active) moveNavIndicator(active);
  });

  /* --------------------------------------------------------------------------
     4. Scroll Reveal Choreography
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     5. Count-Up KPI Numbers
     -------------------------------------------------------------------------- */
  const countEls = document.querySelectorAll('.count-up');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (prefersReducedMotion) {
      el.textContent = target.toFixed(decimals);
      return;
    }

    const duration = 1250;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3.2);
      const current = target * eased;
      el.textContent = current.toFixed(decimals);
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };

    requestAnimationFrame(step);
  };

  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  countEls.forEach((el) => countObserver.observe(el));

  /* --------------------------------------------------------------------------
     6. Filterable Selected Work with Sliding Pill
     -------------------------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const filterPill = document.getElementById('filterPill');
  const filterCount = document.getElementById('filterCount');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  const positionFilterPill = (btn) => {
    if (!filterPill || !btn) return;
    filterPill.style.width = `${btn.offsetWidth}px`;
    filterPill.style.transform = `translateX(${btn.offsetLeft}px)`;
  };

  const initialActiveFilter = document.querySelector('.filter-btn.is-active');
  window.addEventListener('load', () => positionFilterPill(initialActiveFilter));
  document.fonts?.ready?.then(() => {
    positionFilterPill(document.querySelector('.filter-btn.is-active'));
  });
  window.addEventListener('resize', () => {
    positionFilterPill(document.querySelector('.filter-btn.is-active'));
  });
  positionFilterPill(initialActiveFilter);

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      positionFilterPill(btn);

      let visibleCount = 0;
      projectCards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        if (matches) {
          visibleCount += 1;
          card.classList.remove('is-hidden', 'is-filtering-out');
          card.classList.add('is-in');
        } else {
          card.classList.add('is-filtering-out');
          setTimeout(() => {
            if (card.classList.contains('is-filtering-out')) {
              card.classList.add('is-hidden');
            }
          }, 220);
        }
      });

      if (filterCount) {
        const padded = String(visibleCount).padStart(2, '0');
        filterCount.textContent = `${padded} ${visibleCount === 1 ? 'entry' : 'entries'}`;
      }
    });
  });

  /* --------------------------------------------------------------------------
     7. Research Accordion
     -------------------------------------------------------------------------- */
  const pubItems = Array.from(document.querySelectorAll('.pub-item'));
  pubItems.forEach((item) => {
    const trigger = item.querySelector('.pub-item__trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      pubItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.pub-item__trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. Case Study Slide-Over Drawer Modal
     -------------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById('projectModal');
  const modalDrawer = document.getElementById('modalDrawer');
  const modalMeta = document.getElementById('modalMeta');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  let currentProjectKey = null;
  let lastFocusedEl = null;

  const renderCaseStudy = (key) => {
    const data = CASE_STUDIES[key];
    if (!data || !modalContent || !modalMeta) return;
    currentProjectKey = key;
    modalMeta.textContent = data.meta;

    const kpiHtml = data.kpis
      .map(
        (kpi) => `
        <div>
          <div class="modal-kpi__val">${kpi.value}</div>
          <div class="modal-kpi__lbl">${kpi.label}</div>
        </div>`
      )
      .join('');

    const decisionsHtml = data.decisions.map((item) => `<li>${item}</li>`).join('');
    const stackHtml = data.stack.map((tech) => `<span class="tag">${tech}</span>`).join('');

    modalContent.innerHTML = `
      <h2 class="modal-title" id="modalTitle">${data.title}</h2>
      <p class="modal-lead">${data.lead}</p>
      <div class="modal-kpis">${kpiHtml}</div>

      <div class="modal-section">
        <span class="mono-label modal-section__label">01 / Problem Space</span>
        <p>${data.problem}</p>
      </div>

      <div class="modal-section">
        <span class="mono-label modal-section__label">02 / System Architecture</span>
        <div class="modal-diagram">${data.architecture}</div>
      </div>

      <div class="modal-section">
        <span class="mono-label modal-section__label">03 / Key Engineering Trade-offs</span>
        <ul class="modal-list">${decisionsHtml}</ul>
      </div>

      <div class="modal-section">
        <span class="mono-label modal-section__label">04 / Core Stack</span>
        <div class="tag-row">${stackHtml}</div>
      </div>

      <div class="modal-actions">
        <a href="#contact" class="btn btn--primary" id="modalInquireLink">
          <span>Discuss This System</span>
          <span class="btn__arrow" aria-hidden="true">&#8599;</span>
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
          <span>View Repository Template</span>
          <span class="btn__arrow" aria-hidden="true">&#8599;</span>
        </a>
      </div>
    `;

    modalContent.scrollTop = 0;

    modalContent.querySelector('#modalInquireLink')?.addEventListener('click', () => {
      closeModal();
    });
  };

  const openModal = (key) => {
    lastFocusedEl = document.activeElement;
    renderCaseStudy(key);
    modalBackdrop?.classList.add('is-open');
    modalBackdrop?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => modalDrawer?.focus(), 60);
  };

  const closeModal = () => {
    modalBackdrop?.classList.remove('is-open');
    modalBackdrop?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  const navigateProject = (direction) => {
    if (!currentProjectKey) return;
    const idx = PROJECT_ORDER.indexOf(currentProjectKey);
    const nextIdx = (idx + direction + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    renderCaseStudy(PROJECT_ORDER[nextIdx]);
  };

  projectCards.forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open case study: ${card.querySelector('.project-card__title')?.textContent || ''}`);

    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => navigateProject(-1));
  modalNext?.addEventListener('click', () => navigateProject(1));

  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateProject(1);
    if (e.key === 'ArrowLeft') navigateProject(-1);
  });

  /* --------------------------------------------------------------------------
     9. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const setMenuState = (open) => {
    menuToggle?.classList.toggle('is-open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    mobileDrawer?.classList.toggle('is-open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('modal-open', open);
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  /* --------------------------------------------------------------------------
     10. Subtle Custom Cursor & Magnetic Buttons
     -------------------------------------------------------------------------- */
  const cursor = document.getElementById('customCursor');
  const cursorLabel = document.getElementById('cursorLabel');

  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
    });

    const animateCursor = () => {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const label = el.dataset.cursor;
        if (label && cursorLabel) {
          cursorLabel.textContent = label;
          cursor.classList.add('is-label');
        } else {
          cursor.classList.add('is-hover');
        }
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hover', 'is-label');
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
     11. Copy Email, Toast, CV Action & Form Preview Validation
     -------------------------------------------------------------------------- */
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2600);
  };

  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy || 'hello@brosny.dev';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add('is-copied');
      copyBtn.querySelector('.copy-btn__text').textContent = 'Copied';
      showToast('Email copied to clipboard');
      setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.querySelector('.copy-btn__text').textContent = 'Copy';
      }, 2200);
    } catch {
      showToast(`Copy manually: ${email}`);
    }
  });

  document.getElementById('downloadCvBtn')?.addEventListener('click', () => {
    const exp = document.getElementById('experience');
    exp?.scrollIntoView({ behavior: 'smooth' });
    showToast('Viewing Curriculum Vitae — attach PDF link in index.html');
  });

  const inquiryForm = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');
  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = inquiryForm.querySelector('#name').value.trim();
    const email = inquiryForm.querySelector('#email').value.trim();
    const message = inquiryForm.querySelector('#message').value.trim();

    if (!name || !email || !email.includes('@') || !message) {
      formStatus.textContent = 'Please complete your name, valid email, and message.';
      formStatus.classList.remove('is-success');
      formStatus.classList.add('is-error');
      return;
    }

    formStatus.textContent = `Message staged for ${name}. Connect Formspree or an API endpoint to deliver emails.`;
    formStatus.classList.remove('is-error');
    formStatus.classList.add('is-success');
    showToast('Inquiry validated (preview mode)');
    inquiryForm.reset();
  });

  /* --------------------------------------------------------------------------
     12. Live Footer Clock
     -------------------------------------------------------------------------- */
  const clockEl = document.getElementById('localClock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    clockEl.textContent = formatted;
  };
  updateClock();
  setInterval(updateClock, 1000);
})();
