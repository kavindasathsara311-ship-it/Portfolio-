const FALLBACK_PROJECTS = [
    {
        name: "Remittance-Timing-Agent",
        title: "Remittance Coach",
        description: "AI agent that coaches Sri Lankan remittance-receiving families on when to convert and which channels are overcharging them.",
        language: "HTML",
        tags: ["HTML", "JavaScript", "CSS", "AI Agent"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/Remittance-Timing-Agent",
        homepage: "https://remittance-timing-agent.vercel.app"
    },
    {
        name: "Unimart",
        title: "Unimart",
        description: "Full-stack campus student marketplace for buying, selling, trading items, and leaving verified order reviews.",
        language: "TypeScript",
        tags: ["TypeScript", "React 19", "Spring Boot", "Java", "Docker"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/Unimart",
        homepage: null
    },
    {
        name: "budget-tracker",
        title: "Budgetify",
        description: "Multi-user budget tracking app with JWT auth, OTP verification, interactive analytics charts, and automated reports.",
        language: "TypeScript",
        tags: ["TypeScript", "React", "Node.js", "Prisma", "Tailwind CSS"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/budget-tracker",
        homepage: "https://budget-tracker-backend-ten-chi.vercel.app"
    },
    {
        name: "Exposition-site",
        title: "Exposition Site",
        description: "Interactive 3D event and digital magazine showcase built with React, Three.js, Framer Motion, and page-flip views.",
        language: "HTML",
        tags: ["React", "Three.js", "Framer Motion", "Tailwind CSS"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/Exposition-site",
        homepage: "https://exposition-site-lovat.vercel.app"
    },
    {
        name: "QuickBite",
        title: "QuickBite",
        description: "Cross-platform Flutter mobile MVP for campus canteen food ordering with live filtering, cart state, and order tracking.",
        language: "Dart",
        tags: ["Dart", "Flutter", "Mobile MVP"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/QuickBite",
        homepage: null
    },
    {
        name: "EventHub-",
        title: "EventHub",
        description: "Cross-platform event discovery and ticket booking app powered by React Native, Expo, and Firebase Cloud Firestore.",
        language: "JavaScript",
        tags: ["JavaScript", "React Native", "Expo", "Firebase"],
        stars: 0,
        url: "https://github.com/kavindasathsara311-ship-it/EventHub-",
        homepage: null
    }
];

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text ?? '';
    return div.innerHTML;
}

function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = projects.map((project, idx) => {
        const delayClass = `reveal-delay-${(idx % 3) + 1}`;
        const tagsHtml = (project.tags && project.tags.length ? project.tags : [project.language].filter(Boolean))
            .slice(0, 4)
            .map(tag => `<span class="project-tag">${escapeHtml(tag)}</span>`)
            .join('');

        const demoLink = project.homepage
            ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo"><i class="fa fa-external-link" aria-hidden="true"></i> Live Demo</a>`
            : '';

        return `
            <article class="project-card reveal active ${delayClass}">
                <div>
                    <div class="project-card-top">
                        <h3 class="project-title">${escapeHtml(project.title || project.name)}</h3>
                        <span class="project-stars" title="GitHub stars"><i class="fa fa-star" aria-hidden="true"></i> ${Number(project.stars) || 0}</span>
                    </div>
                    <p class="project-desc">${escapeHtml(project.description)}</p>
                </div>
                <div class="project-tags">${tagsHtml}</div>
                <div class="project-links">
                    <a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" class="project-link">
                        <i class="fa fa-github" aria-hidden="true"></i> GitHub
                    </a>
                    ${demoLink}
                </div>
            </article>
        `;
    }).join('');
}

async function loadProjects() {
    let projects = FALLBACK_PROJECTS;

    try {
        const localRes = await fetch('projects.json', { cache: 'no-cache' });
        if (localRes.ok) {
            const data = await localRes.json();
            if (Array.isArray(data.projects) && data.projects.length > 0) {
                projects = data.projects;
            }
        }
    } catch (_) {
        // Fallback already populated for offline or file:// viewing
    }

    renderProjects(projects);

    // Optional live refresh of star counts & homepage URLs without breaking curated summaries
    try {
        const apiRes = await fetch('https://api.github.com/users/kavindasathsara311-ship-it/repos?sort=updated&per_page=30');
        if (!apiRes.ok) return;
        const repos = await apiRes.json();
        if (!Array.isArray(repos)) return;

        const repoMap = new Map(repos.map(r => [r.name, r]));
        const enriched = projects.map(proj => {
            const live = repoMap.get(proj.name);
            if (!live) return proj;
            return {
                ...proj,
                stars: typeof live.stargazers_count === 'number' ? live.stargazers_count : proj.stars,
                description: live.description && live.description.trim().length > 12 ? live.description : proj.description,
                homepage: live.homepage || proj.homepage
            };
        });
        renderProjects(enriched);
    } catch (_) {
        // Silently keep local project data when GitHub API is unreachable or rate-limited
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render GitHub projects with local fallback
    loadProjects();

    // 2. Reveal Animations on Scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 3. Looping Multi-Sentence Typewriter Effect
    const typewriterTextEl = document.querySelector('.typewriter-text');
    const sentences = [
        "IT Undergraduate & Software Developer",
        "Full-Stack Web Developer (React & Node.js)",
        "Mobile App Developer (Flutter & Firebase)",
        "Cybersecurity & Embedded Systems Enthusiast",
        "BSc (Hons) IT Student at University of Kelaniya",
        "Building Clean, Scalable Digital Products"
    ];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sentenceIndex = 0;
    let charIndex = sentences[0].length;
    let isDeleting = true;

    function tickTypewriter() {
        if (!typewriterTextEl) return;
        const current = sentences[sentenceIndex];

        if (isDeleting) {
            charIndex--;
            typewriterTextEl.textContent = current.substring(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                sentenceIndex = (sentenceIndex + 1) % sentences.length;
                setTimeout(tickTypewriter, 350);
                return;
            }
            setTimeout(tickTypewriter, 38);
        } else {
            charIndex++;
            typewriterTextEl.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(tickTypewriter, 1800);
                return;
            }
            setTimeout(tickTypewriter, 70);
        }
    }

    if (typewriterTextEl && !prefersReducedMotion) {
        setTimeout(tickTypewriter, 1800);
    }

    // 4. Navbar Scroll, Mobile Expandable Plus Dock & Active Link Highlighting
    const nav = document.querySelector('.navBar');
    const navMenuBtn = document.getElementById('nav-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const dockWrap = document.getElementById('mobile-dock-wrap');
    const dockPlusBtn = document.getElementById('dock-plus-btn');
    const dockSides = document.querySelectorAll('.dock-side');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.navBarLinks');
    const dockLinks = document.querySelectorAll('.dock-link');
    let lastScrollY = window.scrollY;

    const setDockOpen = (open) => {
        if (!dockWrap || !dockPlusBtn) return;
        dockWrap.classList.toggle('dock-open', open);
        dockPlusBtn.setAttribute('aria-expanded', String(open));
        dockSides.forEach(side => side.setAttribute('aria-hidden', String(!open)));
        if (open) {
            dockWrap.classList.remove('dock-hidden');
        }
    };

    if (navMenuBtn && navMenu) {
        navMenuBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });
    }

    if (dockWrap && dockPlusBtn) {
        dockPlusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setDockOpen(!dockWrap.classList.contains('dock-open'));
        });

        document.addEventListener('click', (e) => {
            if (!dockWrap.contains(e.target)) {
                setDockOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                setDockOpen(false);
            }
        });
    }

    function updateNavState() {
        const currentY = window.scrollY;

        if (nav) {
            nav.classList.toggle('scrolled', currentY > 50);
        }

        // Hide bottom + button on scroll down; show on scroll up, top, or bottom
        if (dockWrap) {
            const isOpen = dockWrap.classList.contains('dock-open');
            const atTop = currentY <= 80;
            const atBottom = (window.innerHeight + currentY) >= document.documentElement.scrollHeight - 70;

            if (isOpen || atTop || atBottom || currentY < lastScrollY - 4) {
                dockWrap.classList.remove('dock-hidden');
            } else if (currentY > lastScrollY + 8 && currentY > 80) {
                dockWrap.classList.add('dock-hidden');
            }
        }
        lastScrollY = currentY;

        let current = sections.length ? sections[0].getAttribute('id') : '';
        const scrollPos = currentY + 180;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) {
                current = section.getAttribute('id');
            }
        });

        // Ensure Contact highlights when scrolled to the bottom of the page
        if ((window.innerHeight + currentY) >= document.documentElement.scrollHeight - 40 && sections.length) {
            current = sections[sections.length - 1].getAttribute('id');
        }

        navLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            link.classList.toggle('active', href === `#${current}`);
        });

        dockLinks.forEach(link => {
            const href = link.getAttribute('href') || '';
            link.classList.toggle('active', href === `#${current}`);
        });
    }

    window.addEventListener('scroll', updateNavState, { passive: true });
    updateNavState();

    // 5. Smooth Scroll for Anchor Links & Auto-Close Mobile Menus
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                if (navMenu && navMenu.classList.contains('open') && navMenuBtn) {
                    navMenu.classList.remove('open');
                    navMenuBtn.setAttribute('aria-expanded', 'false');
                }
                setDockOpen(false);
            }
        });
    });

    // 6. Placeholder social link notice
    const statusEl = document.getElementById('form-status');
    document.querySelectorAll('.placeholder-link').forEach(link => {
        link.addEventListener('click', () => {
            const label = link.getAttribute('data-placeholder-label') || 'social link';
            if (statusEl && label) {
                statusEl.classList.remove('error');
                statusEl.textContent = `Add your ${label} link in index.html, or reach me directly via email/phone below.`;
            }
        });
    });

    // 7. Contact Form Submission (Delivers directly to Gmail via FormSubmit AJAX, with mailto fallback)
    const contactForm = document.getElementById('contact-form');
    const submitBtn = contactForm ? contactForm.querySelector('.submit-btn') : null;
    if (contactForm && statusEl) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            statusEl.classList.remove('error');

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const honey = (document.getElementById('contact-honey')?.value || '').trim();

            if (!name || !email || !subject || !message) {
                statusEl.classList.add('error');
                statusEl.textContent = 'Please fill in your name, email, subject, and message.';
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                statusEl.classList.add('error');
                statusEl.textContent = 'Please enter a valid email address.';
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
            statusEl.textContent = 'Sending your message...';

            try {
                const response = await fetch('https://formsubmit.co/ajax/kavindasathsara311@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message,
                        _subject: `Portfolio Contact: ${subject}`,
                        _replyto: email,
                        _template: 'table',
                        _captcha: 'false',
                        _honey: honey
                    })
                });

                const data = await response.json().catch(() => ({}));
                if (response.ok && (data.success === true || data.success === 'true')) {
                    statusEl.textContent = 'Thank you! Your message has been sent directly to my Gmail.';
                    contactForm.reset();
                } else {
                    throw new Error(data.message || 'Submission failed');
                }
            } catch (_) {
                statusEl.classList.add('error');
                statusEl.textContent = 'Could not send right now. Opening your email app as a backup...';
                const mailtoBody = `Hi Kavinda,\n\n${message}\n\nFrom: ${name} (${email})`;
                window.location.href = `mailto:kavindasathsara311@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                }
            }
        });
    }

    // 8. Footer Year & Fixed Bottom Curtain-Reveal Synchronization
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const mainEl = document.getElementById('main-content');
    const footerSpacer = document.getElementById('footer-spacer');
    const footerEl = document.getElementById('site-footer');
    const footerCard = document.getElementById('footer-card');

    if (mainEl && footerSpacer && footerEl && footerCard) {
        let ticking = false;
        let isFixedCurtain = false;
        let lastMeasuredHeight = 0;

        const syncFooterCurtain = () => {
            footerEl.classList.remove('footer-fixed-curtain');
            const footerHeight = Math.round(footerEl.getBoundingClientRect().height);
            lastMeasuredHeight = footerHeight;

            const canFix = footerHeight > 0 && footerHeight < (window.innerHeight - 20);
            isFixedCurtain = canFix;

            footerEl.classList.toggle('footer-fixed-curtain', canFix);
            footerSpacer.style.height = canFix ? `${footerHeight}px` : '0px';
            updateFooterRevealProgress();
        };

        const updateFooterRevealProgress = () => {
            ticking = false;
            if (prefersReducedMotion) {
                footerCard.style.setProperty('--footer-progress', '1');
                return;
            }

            if (isFixedCurtain) {
                const footerHeight = Math.max(footerEl.getBoundingClientRect().height, 1);
                const mainRect = mainEl.getBoundingClientRect();
                const revealedPx = Math.max(0, window.innerHeight - mainRect.bottom);
                let progress = Math.min(1, Math.max(0, revealedPx / footerHeight));

                if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 4) {
                    progress = 1;
                }

                const eased = 1 - Math.pow(1 - progress, 2);
                footerCard.style.setProperty('--footer-progress', eased.toFixed(4));
            } else {
                const rect = footerEl.getBoundingClientRect();
                const vh = window.innerHeight;
                const travel = Math.max(Math.min(rect.height * 0.8, vh * 0.7), 1);
                let progress = Math.min(1, Math.max(0, (vh - rect.top) / travel));

                if ((vh + window.scrollY) >= document.documentElement.scrollHeight - 4) {
                    progress = 1;
                }

                const eased = 1 - Math.pow(1 - progress, 2);
                footerCard.style.setProperty('--footer-progress', eased.toFixed(4));
            }
        };

        const onScrollFooter = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateFooterRevealProgress);
            }
        };

        if (typeof ResizeObserver === 'function') {
            const ro = new ResizeObserver(() => {
                const currentBorderBoxHeight = Math.round(footerEl.getBoundingClientRect().height);
                if (Math.abs(currentBorderBoxHeight - lastMeasuredHeight) > 2) {
                    syncFooterCurtain();
                }
            });
            ro.observe(footerEl);
        }

        window.addEventListener('scroll', onScrollFooter, { passive: true });
        window.addEventListener('resize', syncFooterCurtain, { passive: true });
        window.addEventListener('load', syncFooterCurtain);
        syncFooterCurtain();
    }
});
