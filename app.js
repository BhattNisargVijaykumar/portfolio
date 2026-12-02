/**
 * Single-Page Scroll-Animated Portfolio Logic - Nisarg Bhatt
 * Features:
 * - ASCII, binary, Python & PHP background canvas reactive to scroll up/down + cursor
 * - Bidirectional Scroll-Reveal animations (.scroll-reveal) & Scroll-Spy navigation
 * - Scroll-Scrubbed Parcel Delivery -> opens Experience manifest
 * - Scroll-Scrubbed Broken Invoice -> unlocks Projects showcase
 * - Services Live Python <-> PHP Repricer Simulation
 * - Contact Section Man Cursor + Move-to-Side Thinking Companion
 * - Project Architecture Modal, Mobile Menu & Contact Form
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

let scrollCanvasVelocity = 0;

function initApp() {
    initDevBackgroundCanvas();
    initTypingEffect();
    initIdeTabs();
    initContactManCompanion();
    initScrollEngine();
    initMobileMenu();
    initProjectModal();
    initServicesRepricerAnimation();
    initContactForm();
}

/* ==========================================
   1. ASCII, Binary & Python/PHP Canvas
   ========================================== */
function initDevBackgroundCanvas() {
    const canvas = document.getElementById('dev-bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glyphs = [
        '0', '1', '01', '10', '0x50', '0x59', '0x4E', '65', '78', '101',
        'def', 'py3', 'async', 'df[]', '<?php', '$sku', 'SQL', 'AI', '=>'
    ];

    let width = 0;
    let height = 0;
    let columns = [];
    const fontSize = 14;
    const colSpacing = 34;
    const pointer = { x: -9999, y: -9999 };

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const colCount = Math.ceil(width / colSpacing);
        columns = Array.from({ length: colCount }, (_, i) => ({
            x: i * colSpacing + 10,
            y: Math.random() * height,
            speed: 0.35 + Math.random() * 0.75,
            glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
            tick: Math.floor(Math.random() * 120)
        }));
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

        // Decay scroll-driven velocity smoothly
        scrollCanvasVelocity *= 0.9;

        for (let i = 0; i < columns.length; i++) {
            const col = columns[i];
            col.tick += 1;
            if (col.tick % 45 === 0) {
                col.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
            }

            const dx = col.x - pointer.x;
            const dy = col.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const nearCursor = dist < 170;

            if (nearCursor) {
                const intensity = 1 - dist / 170;
                ctx.fillStyle = i % 2 === 0
                    ? `rgba(255, 212, 59, ${0.18 + intensity * 0.48})`
                    : `rgba(34, 211, 238, ${0.14 + intensity * 0.42})`;
            } else if (i % 4 === 0) {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.11)';
            } else if (i % 4 === 2) {
                ctx.fillStyle = 'rgba(139, 92, 246, 0.10)';
            } else {
                ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
            }

            ctx.fillText(col.glyph, col.x, col.y);

            if (!prefersReducedMotion) {
                col.y += col.speed - scrollCanvasVelocity;
                if (col.y > height + 30) {
                    col.y = -20;
                    col.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
                } else if (col.y < -30) {
                    col.y = height + 20;
                    col.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
                }
            }
        }

        if (!prefersReducedMotion) {
            requestAnimationFrame(drawFrame);
        }
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
        pointer.x = -9999;
        pointer.y = -9999;
    });

    resize();
    drawFrame();
}

/* ==========================================
   2. Hero Role Typing Animation
   ========================================== */
function initTypingEffect() {
    const target = document.getElementById('typed-role');
    if (!target) return;

    const roles = [
        'Python Automation, Repricers & Data',
        'Python Pandas & SQL Catalog Analytics',
        'Python ⇄ PHP / Magento 2 Bridges',
        'Automated Invoice & ERP Systems',
        'Claude, Antigravity & ChatGPT AI'
    ];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.textContent = roles[0];
        return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
        const current = roles[roleIdx];

        if (deleting) {
            charIdx -= 1;
            target.textContent = current.slice(0, charIdx);
            if (charIdx <= 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(tick, 280);
                return;
            }
            setTimeout(tick, 28);
        } else {
            charIdx += 1;
            target.textContent = current.slice(0, charIdx);
            if (charIdx >= current.length) {
                deleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 52);
        }
    }

    setTimeout(tick, 1800);
}

/* ==========================================
   3. Interactive Hero IDE Tabs
   ========================================== */
function initIdeTabs() {
    const tabs = document.querySelectorAll('.ide-tab');
    const panes = document.querySelectorAll('.ide-code');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetKey = tab.getAttribute('data-tab');
            tabs.forEach((t) => t.classList.remove('active'));
            panes.forEach((p) => p.classList.remove('active'));

            tab.classList.add('active');
            const pane = document.getElementById(`ide-tab-${targetKey}`);
            if (pane) pane.classList.add('active');
        });
    });
}

/* ==========================================
   4. Single-Page Scroll Engine:
      - Progress Bar
      - Scroll-Spy Active Nav
      - Bidirectional Scroll-Reveal (Up & Down)
      - Section-Change Popups (Parcel -> Experience,
        Price-Change Repricer -> Services,
        Broken Invoice -> Projects) + Section Pop-Out
      - Scroll-Activated Contact Man
   ========================================== */
function initScrollEngine() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const sections = Array.from(document.querySelectorAll('section.page-section'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const revealEls = document.querySelectorAll('.scroll-reveal');
    const skillsDash = document.getElementById('skills-dashboard');

    // Popup stage elements
    const popupStage = document.getElementById('scroll-popup-stage');
    const popupParcel = document.getElementById('popup-parcel');
    const popupRepricer = document.getElementById('popup-repricer');
    const popupInvoice = document.getElementById('popup-invoice');

    // Parcel popup internals
    const parcelRouteProgress = document.getElementById('parcel-route-progress');
    const movingParcelWrap = document.getElementById('moving-parcel-wrap');
    const parcelStatusText = document.getElementById('parcel-status-text');

    // Repricer popup internals
    const repStatus = document.getElementById('repricer-popup-status');
    const repBadge = document.getElementById('popup-rep-badge');
    const repPrice = document.getElementById('popup-rep-price');
    const repMargin = document.getElementById('popup-rep-margin');

    // Invoice popup internals
    const invoiceCard = document.getElementById('invoice-fracture-card');
    const invoiceStatusText = document.getElementById('invoice-status-text');
    const invoiceStamp = document.getElementById('inv-stamp');

    // Section pop-out shells
    const popoutShells = {
        experience: document.getElementById('experience-popout-shell'),
        services: document.getElementById('services-popout-shell'),
        projects: document.getElementById('projects-popout-shell')
    };

    let isScrollingDown = true;

    // Scroll-down-only reveal observer (never animates when scrolling up)
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !entry.target.classList.contains('in-view')) {
                    if (!isScrollingDown) {
                        entry.target.style.transition = 'none';
                        entry.target.classList.add('in-view');
                        entry.target.offsetHeight;
                        entry.target.style.transition = '';
                    } else {
                        entry.target.classList.add('in-view');
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -30px 0px'
        });

        revealEls.forEach((el) => revealObserver.observe(el));
        if (skillsDash) revealObserver.observe(skillsDash);
    } else {
        revealEls.forEach((el) => el.classList.add('in-view'));
        if (skillsDash) skillsDash.classList.add('in-view');
    }

    let lastScrollY = window.scrollY;
    let rafPending = false;
    let lastPopupSection = null;
    let popupTimers = [];
    let isFirstTick = true;
    let isPopupScrollLocked = false;
    let programmaticTargetSection = null;
    let programmaticClearTimer = null;
    const headerEl = document.querySelector('header');
    const scrollBlockKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' ', 'Home', 'End']);

    function clamp01(val) {
        return Math.max(0, Math.min(1, val));
    }

    function preventScrollInput(e) {
        if (!isPopupScrollLocked) return;
        if (e.type === 'keydown' && !scrollBlockKeys.has(e.key)) return;
        e.preventDefault();
    }

    function lockBackgroundScroll() {
        if (isPopupScrollLocked) return;
        isPopupScrollLocked = true;

        const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
            if (headerEl) headerEl.style.paddingRight = `${scrollbarWidth}px`;
        }

        document.documentElement.classList.add('popup-scroll-locked');
        document.body.classList.add('popup-scroll-locked');
    }

    function unlockBackgroundScroll() {
        if (!isPopupScrollLocked) return;
        isPopupScrollLocked = false;

        document.documentElement.classList.remove('popup-scroll-locked');
        document.body.classList.remove('popup-scroll-locked');
        document.body.style.paddingRight = '';
        if (headerEl) headerEl.style.paddingRight = '';
    }

    window.addEventListener('wheel', preventScrollInput, { passive: false });
    window.addEventListener('touchmove', preventScrollInput, { passive: false });
    window.addEventListener('keydown', preventScrollInput, { passive: false });

    function clearPopupTimers() {
        popupTimers.forEach((id) => clearTimeout(id));
        popupTimers = [];
    }

    function resetAllPopups() {
        clearPopupTimers();
        unlockBackgroundScroll();
        if (popupStage) popupStage.classList.remove('active');

        [popupParcel, popupRepricer, popupInvoice].forEach((wrap) => {
            if (wrap) wrap.classList.remove('active', 'hiding', 'parcel-sequence-delivered', 'parcel-sequence-opened');
        });
        if (parcelRouteProgress) parcelRouteProgress.style.width = '0%';
        if (movingParcelWrap) movingParcelWrap.style.left = '6%';
        if (invoiceCard) invoiceCard.classList.remove('invoice-cracking', 'invoice-broken');
        if (repBadge) repBadge.classList.remove('done');
    }

    function triggerSectionPopOut(sectionKey) {
        const shell = popoutShells[sectionKey];
        if (!shell) return;
        shell.classList.remove('popout-active');
        // Force reflow to restart pop-out keyframe animation reliably
        shell.offsetHeight;
        shell.classList.add('popout-active');
    }

    function hidePopupWithFade(wrap, sectionKey) {
        if (wrap) wrap.classList.add('hiding');
        triggerSectionPopOut(sectionKey);

        popupTimers.push(setTimeout(() => {
            resetAllPopups();
        }, 280));
    }

    function playParcelPopup() {
        if (!popupStage || !popupParcel) return;
        resetAllPopups();
        lockBackgroundScroll();

        if (parcelStatusText) parcelStatusText.textContent = 'DISPATCHING PARCEL FROM AHMEDABAD HUB...';
        popupStage.classList.add('active');
        popupParcel.classList.add('active');

        popupTimers.push(setTimeout(() => {
            if (parcelStatusText) parcelStatusText.textContent = 'IN TRANSIT → USA PRODUCTION...';
            popupParcel.classList.add('parcel-sequence-delivered');
            if (parcelRouteProgress) parcelRouteProgress.style.width = '100%';
            if (movingParcelWrap) movingParcelWrap.style.left = '94%';
        }, 60));

        popupTimers.push(setTimeout(() => {
            if (parcelStatusText) parcelStatusText.textContent = 'PARCEL OPENED ✓ DELIVERING EXPERIENCE...';
            if (movingParcelWrap) movingParcelWrap.style.left = '50%';
            popupParcel.classList.add('parcel-sequence-opened');
        }, 520));

        popupTimers.push(setTimeout(() => {
            hidePopupWithFade(popupParcel, 'experience');
        }, 1220));
    }

    function playRepricerPopup() {
        if (!popupStage || !popupRepricer) return;
        resetAllPopups();
        lockBackgroundScroll();

        if (repStatus) repStatus.textContent = 'PYTHON REPRICER SCANNING COMPETITOR...';
        if (repBadge) repBadge.textContent = 'SCANNING';
        if (repPrice) repPrice.textContent = '$64.50';
        if (repMargin) repMargin.textContent = '+20.0%';

        popupStage.classList.add('active');
        popupRepricer.classList.add('active');

        popupTimers.push(setTimeout(() => {
            if (repStatus) repStatus.textContent = 'APPLYING MARGIN GUARDRAIL...';
            if (repBadge) repBadge.textContent = 'REPRICING';
            if (repPrice) repPrice.textContent = '$63.10';
            if (repMargin) repMargin.textContent = '+22.3%';
        }, 260));

        popupTimers.push(setTimeout(() => {
            if (repStatus) repStatus.textContent = 'PRICE UPDATED ✓ SYNCING TO MAGENTO PHP...';
            if (repBadge) {
                repBadge.textContent = 'SYNCED ✓';
                repBadge.classList.add('done');
            }
            if (repPrice) repPrice.textContent = '$61.95';
            if (repMargin) repMargin.textContent = '+24.1%';
        }, 640));

        popupTimers.push(setTimeout(() => {
            hidePopupWithFade(popupRepricer, 'services');
        }, 1220));
    }

    function playInvoicePopup() {
        if (!popupStage || !popupInvoice || !invoiceCard) return;
        resetAllPopups();
        lockBackgroundScroll();

        if (invoiceStatusText) invoiceStatusText.textContent = 'INSPECTING INVOICE #INV-2026-PY...';
        if (invoiceStamp) invoiceStamp.textContent = 'RECONCILING';
        popupStage.classList.add('active');
        popupInvoice.classList.add('active');

        popupTimers.push(setTimeout(() => {
            if (invoiceStatusText) invoiceStatusText.textContent = 'FRACTURING INVOICE ARTIFACT...';
            invoiceCard.classList.add('invoice-cracking');
        }, 90));

        popupTimers.push(setTimeout(() => {
            if (invoiceStatusText) invoiceStatusText.textContent = 'INVOICE BROKEN ⚡ POPPING OUT PROJECTS...';
            if (invoiceStamp) invoiceStamp.textContent = 'BROKEN // OPEN';
            invoiceCard.classList.add('invoice-broken');
        }, 460));

        popupTimers.push(setTimeout(() => {
            hidePopupWithFade(popupInvoice, 'projects');
        }, 1220));
    }

    function handleSectionTransitionPopup(currentSectionId) {
        if (isFirstTick) {
            lastPopupSection = currentSectionId;
            return;
        }

        // Wait until programmatic nav scroll reaches its target section before checking
        if (programmaticTargetSection && currentSectionId !== programmaticTargetSection) {
            return;
        }
        if (programmaticTargetSection && currentSectionId === programmaticTargetSection) {
            programmaticTargetSection = null;
            clearTimeout(programmaticClearTimer);
        }

        if (currentSectionId === lastPopupSection) return;
        lastPopupSection = currentSectionId;

        // Stop all section transition animations when scrolling UP
        if (!isScrollingDown) {
            resetAllPopups();
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            triggerSectionPopOut(currentSectionId);
            return;
        }

        if (currentSectionId === 'experience') {
            playParcelPopup();
        } else if (currentSectionId === 'services') {
            playRepricerPopup();
        } else if (currentSectionId === 'projects') {
            playInvoicePopup();
        } else {
            resetAllPopups();
        }
    }

    // Prevent intermediate popups from locking scroll mid-way during nav anchor jumps
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', () => {
            const targetId = anchor.getAttribute('href').slice(1);
            if (!targetId) return;
            resetAllPopups();
            programmaticTargetSection = targetId;
            clearTimeout(programmaticClearTimer);
            programmaticClearTimer = setTimeout(() => {
                programmaticTargetSection = null;
            }, 1200);
        });
    });

    function updateScrollSpyAndPopups() {
        const scrollMid = window.scrollY + window.innerHeight * 0.44;
        let currentSectionId = 'home';

        for (const sec of sections) {
            const top = sec.offsetTop;
            const bottom = top + sec.offsetHeight;
            if (scrollMid >= top && scrollMid < bottom) {
                currentSectionId = sec.id;
                break;
            }
        }

        // Near bottom of page => ensure contact is active
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
            currentSectionId = 'contact';
        }

        navLinks.forEach((link) => {
            const target = link.getAttribute('data-section');
            link.classList.toggle('active', target === currentSectionId);
        });

        if (currentSectionId === 'home' || currentSectionId === 'contact') {
            document.body.classList.add('hide-nav-hire');
        } else {
            document.body.classList.remove('hide-nav-hire');
        }

        handleSectionTransitionPopup(currentSectionId);

        if (typeof syncContactManScreenState === 'function') {
            syncContactManScreenState(currentSectionId === 'contact');
        }
    }

    function onScrollTick() {
        rafPending = false;
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY;
        lastScrollY = currentY;

        if (delta > 0) {
            isScrollingDown = true;
            scrollCanvasVelocity = Math.min(10, delta * 0.25);
        } else if (delta < 0) {
            isScrollingDown = false;
            scrollCanvasVelocity = 0;
        }

        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progressBar) {
            progressBar.style.width = `${clamp01(currentY / maxScroll) * 100}%`;
        }

        updateScrollSpyAndPopups();
        isFirstTick = false;
    }

    window.addEventListener('scroll', () => {
        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(onScrollTick);
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(onScrollTick);
        }
    });

    // Run once on load
    onScrollTick();
}

/* ==========================================
   5. Project Architecture Modal
   ========================================== */
const projectDetails = {
    'repricer': {
        filename: 'repricer_worker.py',
        tags: ['Python 3', 'Asyncio', 'PHP / Magento API', 'Redis', 'Dynamic Pricing'],
        title: 'Python Multi-Product Repricer Engine',
        summary: 'Automated Python repricing engine continuously optimizing catalog prices across 50,000+ SKUs and syncing back to Magento 2 PHP.',
        challenge: 'Manual price updates across 50,000+ SKUs could not keep pace with marketplace competition while protecting minimum profit margins.',
        bullets: [
            'Built asynchronous Python workers comparing vendor costs, shipping fees, and live competitor pricing feeds.',
            'Enforced strict min-margin floor rules and anomaly checks in Python before emitting price updates.',
            'Synced validated optimal prices to Magento 2 PHP endpoints and catalog tables with Redis caching.'
        ],
        metrics: ['Python-First Engine', '50K+ SKUs Managed', 'Automated Margin Floor']
    },
    'data-hub': {
        filename: 'catalog_etl_analyst.py',
        tags: ['Python', 'Pandas', 'MySQL Analytics', 'CSV / JSON ETL'],
        title: 'Python Product Data Analytics & Catalog ETL Hub',
        summary: 'Data-analyst grade Python & SQL pipeline for product catalog governance, enrichment, and margin intelligence.',
        challenge: 'Inconsistent vendor feeds, duplicate attributes, and fragmented stock data slowed merchandising and pricing decisions.',
        bullets: [
            'Built Python Pandas ETL pipelines to normalize titles, SKUs, categories, and product attributes across vendor feeds.',
            'Created SQL & Python analytics views tracking SKU sales velocity, dead-stock risk, and net margin performance.',
            'Replaced error-prone manual spreadsheets with schema-validated automated import/export jobs.'
        ],
        metrics: ['Pandas + SQL ETL', 'Margin & Velocity BI', 'Automated Feed QA']
    },
    'invoice-engine': {
        filename: 'InvoiceSyncObserver.php',
        tags: ['PHP 8', 'Magento 2', 'Python Auditor', 'MySQL', 'ERP Sync'],
        title: 'Magento 2 Invoice & ERP Reconciliation Engine',
        summary: 'Mission-critical PHP/Magento 2 invoicing and order-to-parcel workflow paired with Python anomaly detection & healing scripts.',
        challenge: 'High-volume US orders occasionally experienced broken invoice states, tax rounding mismatches, or delayed ERP syncs.',
        bullets: [
            'Built resilient Magento 2 PHP observers & queue consumers for automated invoice generation and PDF dispatch.',
            'Paired with Python auditing scripts to detect and repair broken or stuck invoices and credit memos.',
            'Integrated real-time parcel tracking webhooks and ERP accounting reconciliation with full audit logging.'
        ],
        metrics: ['99.9% Invoice Integrity', 'Python + PHP Sync', 'Automated Credit Memos']
    },
    'ai-suite': {
        filename: 'ai_commerce_agent.py',
        tags: ['Python 3', 'Claude', 'Antigravity', 'ChatGPT', 'Automation'],
        title: 'AI-Augmented Python & Commerce Suite',
        summary: 'Integrating Python automation with Claude, Antigravity, and ChatGPT directly into software delivery, SQL analytics, and catalog ops.',
        challenge: 'Accelerating complex Python & Magento module delivery, SQL debugging, and thousands of catalog attribute updates without sacrificing quality.',
        bullets: [
            'Used Claude for deep architectural reviews, Python/PHP refactoring, and edge-case debugging on invoice pipelines.',
            'Leveraged Antigravity for multi-file feature implementation, interactive frontend animations, and rapid prototyping.',
            'Combined Python scripts with ChatGPT prompts for product specification normalization, regex generation, and SQL query tuning.'
        ],
        metrics: ['3.5x Delivery Velocity', 'AI-Assisted QA', 'Python + LLM Automation']
    }
};

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!modal) return;

    function openModal(key) {
        const data = projectDetails[key];
        if (!data) return;

        document.getElementById('modal-filename').textContent = data.filename;
        document.getElementById('modal-project-title').textContent = data.title;
        document.getElementById('modal-summary').textContent = data.summary;
        document.getElementById('modal-challenge').textContent = data.challenge;

        const tagsEl = document.getElementById('modal-tags');
        tagsEl.innerHTML = data.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');

        const bulletsEl = document.getElementById('modal-bullets');
        bulletsEl.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');

        const metricsEl = document.getElementById('modal-metrics');
        metricsEl.innerHTML = data.metrics.map((m) => `<span class="modal-metric-pill">${m}</span>`).join('');

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    document.querySelectorAll('.inspect-project-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            openModal(btn.getAttribute('data-project'));
        });
    });

    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ==========================================
   6. Mobile Navigation Toggle
   ========================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const hireBtn = document.querySelector('.nav-btn-hire');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });

    if (hireBtn) {
        hireBtn.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    }

    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
        }
    });
}

/* ==========================================
   7. Contact Form Submission Simulation
   ========================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-message');

    if (!contactForm || !formMsg) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting Payload...';

        const nameVal = document.getElementById('form-name').value.trim();
        const emailVal = document.getElementById('form-email').value.trim();
        const msgVal = document.getElementById('form-msg').value.trim();

        if (!nameVal || !emailVal || !msgVal) {
            showFormFeedback('Please complete all required fields before transmitting.', 'error');
            resetSubmitBtn();
            return;
        }

        setTimeout(() => {
            showFormFeedback('200 OK — Payload received! Thank you for reaching out; I will respond shortly.', 'success');
            contactForm.reset();
            resetSubmitBtn();
        }, 1100);

        function resetSubmitBtn() {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });

    function showFormFeedback(text, type) {
        formMsg.textContent = text;
        formMsg.className = `form-msg ${type}`;
        formMsg.style.display = 'block';

        setTimeout(() => {
            formMsg.style.display = 'none';
        }, 6000);
    }
}

/* ==========================================
   8. Services Live Repricer Engine Animation
   ========================================== */
function initServicesRepricerAnimation() {
    const steps = [
        document.getElementById('rep-step-1'),
        document.getElementById('rep-step-2'),
        document.getElementById('rep-step-3')
    ];
    const cardSku = document.getElementById('svc-card-sku');
    const cardPrice = document.getElementById('svc-card-price');

    const rows = [
        { el: document.getElementById('rll-row-0'), sku: 'US-ELEC-104', baseComp: 64.50, floor: 58.00, cost: 49.00, statuses: ['SCANNING...', 'FLOOR CHECK', 'REPRICED ✓'] },
        { el: document.getElementById('rll-row-1'), sku: 'US-HOME-289', baseComp: 38.20, floor: 35.50, cost: 29.80, statuses: ['SCANNING...', 'FLOOR CHECK', 'FLOOR OK ✓'] },
        { el: document.getElementById('rll-row-2'), sku: 'US-TOOL-512', baseComp: 119.00, floor: 105.00, cost: 88.00, statuses: ['SCANNING...', 'FLOOR CHECK', 'SYNCED PHP ✓'] }
    ];

    if (!steps[0] || !rows[0].el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let stepIdx = 0;
    let activeRowIdx = 0;

    setInterval(() => {
        stepIdx = (stepIdx + 1) % 3;
        steps.forEach((s, idx) => {
            if (s) s.classList.toggle('active', idx === stepIdx);
        });

        if (stepIdx === 0) {
            activeRowIdx = (activeRowIdx + 1) % rows.length;
        }

        const item = rows[activeRowIdx];
        rows.forEach((r, idx) => {
            if (r.el) r.el.classList.toggle('updating', idx === activeRowIdx);
        });

        const delta = (Math.random() * 2.4 - 1.2);
        const compPrice = Math.max(item.floor + 0.5, item.baseComp + delta);
        const optimalPrice = Math.max(item.floor, compPrice - 1.15);
        const marginPct = ((optimalPrice - item.cost) / optimalPrice) * 100;

        if (item.el) {
            const compEl = item.el.querySelector('.rll-comp');
            const optEl = item.el.querySelector('.rll-opt');
            const mrgEl = item.el.querySelector('.rll-mrg');
            const statEl = item.el.querySelector('.rll-stat');

            if (stepIdx === 0 && compEl) {
                compEl.textContent = `$${compPrice.toFixed(2)}`;
            }
            if (stepIdx >= 1 && optEl && mrgEl) {
                optEl.textContent = `$${optimalPrice.toFixed(2)}`;
                mrgEl.textContent = `+${marginPct.toFixed(1)}%`;
            }
            if (statEl) {
                statEl.textContent = item.statuses[stepIdx];
            }
        }

        if (cardSku && cardPrice && stepIdx === 2) {
            cardSku.textContent = item.sku;
            cardPrice.textContent = `$${compPrice.toFixed(2)} → $${optimalPrice.toFixed(2)}`;
        }
    }, 950);
}

/* ==========================================
   9. Contact Man Cursor & Thinking Companion
   ========================================== */
let syncContactManScreenState = null;

function initContactManCompanion() {
    const man = document.getElementById('contact-man-companion');
    const thoughtText = document.getElementById('man-thought-text');
    const formPanel = document.getElementById('contact-form-panel');
    const mobileManSlot = document.getElementById('mobile-man-slot');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const msgInput = document.getElementById('form-msg');
    const contactForm = document.getElementById('contact-form');

    if (!man || !thoughtText || !formPanel) return;

    let isContactActive = false;
    let isThinkingMode = false;
    let lastMouseX = window.innerWidth * 0.5;
    let lastMouseY = window.innerHeight * 0.4;
    let thoughtCycleTimer = null;

    const thinkingPrompts = [
        'Thinking what to write...',
        'Python, Data, or Magento PHP?',
        'Hmm... adding project scope!',
        'Checking timeline & details...'
    ];
    let promptIdx = 0;

    function isCompactViewport() {
        return window.innerWidth <= 1024;
    }

    function syncManHostContainer() {
        if (isCompactViewport() && mobileManSlot) {
            if (man.parentElement !== mobileManSlot) {
                mobileManSlot.appendChild(man);
            }
            document.body.classList.remove('contact-man-cursor');
            man.classList.remove('mode-cursor');
            man.classList.add('visible', 'mode-thinking');
            man.style.transform = '';
            if (!thoughtText.textContent || thoughtText.textContent === 'Thinking...') {
                thoughtText.textContent = 'Thinking what to write...';
            }
        } else {
            if (man.parentElement !== document.body) {
                document.body.appendChild(man);
            }
            if (!isContactActive) {
                man.classList.remove('visible', 'mode-cursor', 'mode-thinking');
            }
        }
    }

    function placeManAt(x, y) {
        if (isCompactViewport()) return;
        man.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    }

    function moveManToFormSide(activeEl) {
        if (isCompactViewport()) return;
        const rect = formPanel.getBoundingClientRect();
        const elRect = activeEl ? activeEl.getBoundingClientRect() : rect;
        const spaceRight = window.innerWidth - rect.right;

        let targetX;
        let targetY = Math.max(95, Math.min(window.innerHeight - 130, elRect.top - 10));

        if (spaceRight >= 120) {
            targetX = Math.min(window.innerWidth - 95, rect.right + 18);
        } else {
            targetX = Math.max(16, rect.left - 86);
        }

        placeManAt(targetX, targetY);
    }

    function startThoughtCycle() {
        if (thoughtCycleTimer) return;
        thoughtCycleTimer = setInterval(() => {
            if (!isThinkingMode && !isCompactViewport()) return;
            promptIdx = (promptIdx + 1) % thinkingPrompts.length;
            thoughtText.textContent = thinkingPrompts[promptIdx];
        }, 2400);
    }

    function enterCursorMode() {
        if (isCompactViewport()) {
            syncManHostContainer();
            return;
        }
        if (!isContactActive) return;
        isThinkingMode = false;
        clearInterval(thoughtCycleTimer);
        thoughtCycleTimer = null;

        document.body.classList.add('contact-man-cursor');
        man.classList.remove('mode-thinking');
        man.classList.add('visible', 'mode-cursor');
        placeManAt(lastMouseX - 8, lastMouseY - 8);
    }

    function enterThinkingMode(activeEl, customMsg) {
        if (isCompactViewport()) {
            syncManHostContainer();
            isThinkingMode = true;
            if (customMsg) thoughtText.textContent = customMsg;
            startThoughtCycle();
            return;
        }
        if (!isContactActive) return;
        isThinkingMode = true;

        document.body.classList.remove('contact-man-cursor');
        man.classList.remove('mode-cursor');
        man.classList.add('visible', 'mode-thinking');

        if (customMsg) {
            thoughtText.textContent = customMsg;
        }
        moveManToFormSide(activeEl);
        startThoughtCycle();
    }

    syncContactManScreenState = function (active) {
        if (isCompactViewport()) {
            isContactActive = active;
            syncManHostContainer();
            if (active) startThoughtCycle();
            return;
        }

        if (active === isContactActive) return;
        isContactActive = active;

        if (active) {
            const focused = document.activeElement;
            const isTypingEl = focused === nameInput || focused === emailInput || focused === msgInput;
            if (isTypingEl) {
                enterThinkingMode(focused, 'Thinking for your input...');
            } else {
                enterCursorMode();
            }
        } else {
            isThinkingMode = false;
            clearInterval(thoughtCycleTimer);
            thoughtCycleTimer = null;
            document.body.classList.remove('contact-man-cursor');
            man.classList.remove('visible', 'mode-cursor', 'mode-thinking');
        }
    };

    window.addEventListener('mousemove', (e) => {
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        if (isCompactViewport() || !isContactActive || isThinkingMode) return;
        man.classList.add('visible', 'mode-cursor');
        placeManAt(lastMouseX - 8, lastMouseY - 8);
    }, { passive: true });

    window.addEventListener('scroll', () => {
        if (!isCompactViewport() && isContactActive && isThinkingMode) {
            moveManToFormSide(document.activeElement);
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        syncManHostContainer();
        if (!isCompactViewport() && isContactActive) {
            if (isThinkingMode) {
                moveManToFormSide(document.activeElement);
            } else {
                enterCursorMode();
            }
        }
    });

    const fieldConfigs = [
        { el: nameInput, focusMsg: 'Thinking... who is reaching out?', typeMsg: (v) => v ? `Nice to meet you, ${v.split(' ')[0]}!` : 'Thinking of your name...' },
        { el: emailInput, focusMsg: 'Thinking... where to reply?', typeMsg: () => 'Validating reply endpoint...' },
        { el: msgInput, focusMsg: 'Thinking what to write...', typeMsg: (v) => v.length > 25 ? 'Great details — keep typing!' : 'Hmm... Python, Repricer, or PHP?' }
    ];

    fieldConfigs.forEach(({ el, focusMsg, typeMsg }) => {
        if (!el) return;
        el.addEventListener('focus', () => enterThinkingMode(el, focusMsg));
        el.addEventListener('input', () => enterThinkingMode(el, typeMsg(el.value.trim())));
        el.addEventListener('blur', () => {
            setTimeout(() => {
                const active = document.activeElement;
                if (active !== nameInput && active !== emailInput && active !== msgInput) {
                    if (isCompactViewport()) {
                        isThinkingMode = false;
                        thoughtText.textContent = 'Thinking what to write...';
                    } else {
                        enterCursorMode();
                    }
                }
            }, 120);
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', () => {
            if (isContactActive || isCompactViewport()) {
                enterThinkingMode(contactForm, 'Transmitting your payload! 🚀');
            }
        });
    }

    syncManHostContainer();
}
