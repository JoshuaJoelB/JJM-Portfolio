(function() {
    'use strict';

    // ============================================================
    // THEME TOGGLE
    // ============================================================
    const htmlEl = document.documentElement;

    const getCurrentTheme = function() {
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const updateThemeIcons = function(theme) {
        const iconClass = theme === 'dark' ? 'bi-unlock-fill' : 'bi-lock-fill';
        document.querySelectorAll('.sidebar-theme-toggle i, #mobileThemeToggle i, .mobile-theme-toggle i').forEach(function(el) {
            el.className = 'bi ' + iconClass;
        });
    };

    const setTheme = function(theme) {
        if (theme === 'dark') {
            htmlEl.setAttribute('data-bs-theme', 'dark');
            htmlEl.classList.add('dark');
        } else {
            htmlEl.setAttribute('data-bs-theme', 'light');
            htmlEl.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
        updateThemeIcons(theme);
    };

    // Initialize
    setTheme(getCurrentTheme());

    const toggleTheme = function() {
        const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
        setTheme(next);
    };

    // ---- Event delegation for theme toggles (works for dynamically loaded buttons) ----
    document.addEventListener('click', function(e) {
        var target = e.target.closest('.sidebar-theme-toggle, #mobileThemeToggle, .mobile-theme-toggle');
        if (target) {
            e.preventDefault();
            toggleTheme();
        }
    });

    // ============================================================
    // MOBILE HAMBURGER MENU
    // ============================================================
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            mobileMenu.classList.toggle('active');
            hamburger.classList.toggle('open');
        });

        // Close menu when clicking a link
        var mobileLinks = mobileMenu.querySelectorAll('.nav-link');
        mobileLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('open');
            });
        });
    }

    // ============================================================
    // NAVIGATION HIGHLIGHTING (scroll spy)
    // ============================================================
    var sections = document.querySelectorAll('section');

    var updateActiveNav = function() {
        var current = '';
        var scrollY = window.pageYOffset || window.scrollY || 0;
        var page = (window.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
        sections.forEach(function(section) {
            var top = section.offsetTop;
            var height = section.clientHeight;
            if (scrollY >= top - 100) {
                current = section.getAttribute('id');
            }
        });
        var active = current || page;
        document.querySelectorAll('.nav-link').forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === active) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ============================================================
// CERTIFICATION MODAL – Populate data + image
// ============================================================
var certModal = document.getElementById('certModal');
if (certModal) {
    certModal.addEventListener('show.bs.modal', function(event) {
        var trigger = event.relatedTarget;
        if (trigger) {
            var name = trigger.getAttribute('data-cert-name') || 'Certification Name';
            var issuer = trigger.getAttribute('data-cert-issuer') || 'Issuer Name';
            var imgSrc = trigger.getAttribute('data-cert-img') || '';
            var date = trigger.getAttribute('data-cert-date') || 'August 2026';

            var titleEl = document.getElementById('certModalTitle');
            var issuerEl = document.getElementById('certModalIssuer');
            var holderEl = document.getElementById('certModalHolder');
            var dateEl = document.getElementById('certModalDate');
            var imgEl = document.getElementById('certModalImage');
            var verifyLink = document.getElementById('certModalVerifyLink');

            if (titleEl) titleEl.textContent = name;
            if (issuerEl) issuerEl.textContent = issuer;
            if (holderEl) holderEl.textContent = 'Joshua Mateo';
            if (dateEl) dateEl.textContent = date;

            if (imgEl) {
                if (imgSrc) {
                    imgEl.src = imgSrc;
                    imgEl.style.display = 'inline';
                    imgEl.onerror = function() {
                        this.style.display = 'none';
                    };
                } else {
                    imgEl.style.display = 'none';
                }
            }

            if (verifyLink) {
                var verifyUrl = trigger.getAttribute('data-cert-verify');
                if (verifyUrl) {
                    verifyLink.href = verifyUrl;
                    verifyLink.textContent = 'Verify on ' + issuer + ' →';
                    verifyLink.style.display = '';
                } else {
                    verifyLink.style.display = 'none';
                }
            }
        }
    });
}

    // ============================================================
    // SIDEBAR LOADER – with reinit function
    // ============================================================
    window.reinitTheme = function() {
        updateThemeIcons(getCurrentTheme());
        updateActiveNav();
        // Re-attach hamburger if needed (but it's already attached via the main listener)
    };

    // Handle navbar loading after fetch
    // The navbar container ID should be 'navbar-container'
    // The actual loading is handled in the HTML script block

    // ============================================================
    // OBSIDIAN PRISM – interactive dot-matrix background
    // ============================================================
    (function initPrismBackground() {
        var canvas = document.getElementById('dot-matrix-canvas');
        if (!canvas || !canvas.getContext) return;

        var ctx = canvas.getContext('2d');
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var dots = [];
        var ripples = [];
        var pointer = { x: -9999, y: -9999, lastX: -9999, lastY: -9999, active: false };

        var isDark = function() {
            return document.documentElement.classList.contains('dark');
        };

        var build = function() {
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            dots = [];
            var spacing = 22;
            var cols = Math.ceil(window.innerWidth / spacing);
            var rows = Math.ceil(window.innerHeight / spacing);

            for (var r = 0; r < rows; r++) {
                for (var c = 0; c < cols; c++) {
                    var nx = c / cols;
                    var ny = r / rows;
                    // Denser cluster low and right of centre, like the Prism mod
                    var cluster = Math.exp(-Math.pow((nx - 0.62) * 2.6, 2) - Math.pow((ny - 0.72) * 2.4, 2));
                    if (Math.random() < 0.24 + cluster * 0.5) {
                        dots.push({
                            x: c * spacing,
                            y: r * spacing,
                            a: 0.05 + cluster * 0.16 + Math.random() * 0.05,
                            s: Math.random() > 0.85 ? 1.6 : 1.1
                        });
                    }
                }
            }
        };

        var spawn = function(x, y, strength) {
            if (reduce) return;
            ripples.push({ x: x, y: y, radius: 0, max: 220 * strength, alpha: 0.5 * strength });
            if (ripples.length > 8) ripples.shift();
        };

        window.addEventListener('pointermove', function(e) {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
            var dx = pointer.x - pointer.lastX;
            var dy = pointer.y - pointer.lastY;
            if (dx * dx + dy * dy > 34 * 34) {
                pointer.lastX = pointer.x;
                pointer.lastY = pointer.y;
                spawn(pointer.x, pointer.y, 0.8);
            }
        }, { passive: true });

        window.addEventListener('pointerdown', function(e) {
            spawn(e.clientX, e.clientY, 1.2);
        }, { passive: true });

        window.addEventListener('pointerleave', function() {
            pointer.active = false;
        });

        var draw = function() {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            var dark = isDark();
            var base = dark ? '238, 241, 247' : '11, 11, 15';
            var wave = dark ? '255, 255, 255' : '11, 11, 15';

            for (var i = ripples.length - 1; i >= 0; i--) {
                var rp = ripples[i];
                rp.radius += 4;
                rp.alpha *= 0.96;
                if (rp.radius > rp.max || rp.alpha < 0.02) ripples.splice(i, 1);
            }

            for (var j = 0; j < dots.length; j++) {
                var d = dots[j];
                var boost = 0;
                var ox = 0;
                var oy = 0;

                if (pointer.active && !reduce) {
                    var pdx = d.x - pointer.x;
                    var pdy = d.y - pointer.y;
                    var pd = Math.hypot(pdx, pdy);
                    if (pd < 130) boost += (1 - pd / 130) * 0.2;
                }

                for (var k = 0; k < ripples.length; k++) {
                    var ring = ripples[k];
                    var dx = d.x - ring.x;
                    var dy = d.y - ring.y;
                    var dist = Math.hypot(dx, dy);
                    var band = Math.abs(dist - ring.radius);
                    if (band < 42 && dist > 1) {
                        var crest = Math.cos((band / 42) * (Math.PI / 2));
                        var energy = crest * ring.alpha;
                        boost += energy * 0.5;
                        ox += (dx / dist) * energy * 3.5;
                        oy += (dy / dist) * energy * 3.5;
                    }
                }

                var alpha = Math.min(0.55, Math.max(0.02, d.a + boost));
                var size = d.s + boost * 2;
                ctx.fillStyle = 'rgba(' + (boost > 0.06 ? wave : base) + ', ' + alpha + ')';
                ctx.fillRect(d.x + ox, d.y + oy, size, size);
            }

            if (!reduce) requestAnimationFrame(draw);
        };

        window.addEventListener('resize', build);
        build();
        draw();
    })();

    // ============================================================
    // GITHUB ACTIVITY HEATMAP (monochrome)
    // ============================================================
    (function initGitHubHeatmap() {
        var grid = document.getElementById('heatGrid');
        if (!grid) return;

        var totalEl = document.getElementById('heatTotal');
        var user = 'JoshuaJoelB';

        fetch('https://github-contributions-api.jogruber.de/v4/' + user + '?y=last')
            .then(function(res) {
                if (!res.ok) throw new Error('GitHub activity unavailable');
                return res.json();
            })
            .then(function(data) {
                var days = data.contributions || [];
                var frag = document.createDocumentFragment();

                days.forEach(function(day) {
                    var cell = document.createElement('span');
                    cell.className = 'heat-cell';
                    cell.setAttribute('data-level', day.level);
                    cell.title = day.count + (day.count === 1 ? ' contribution on ' : ' contributions on ') + day.date;
                    frag.appendChild(cell);
                });

                grid.appendChild(frag);

                var total = data.total ? data.total.lastYear : days.reduce(function(sum, d) { return sum + d.count; }, 0);
                grid.setAttribute('aria-label', total + ' GitHub contributions in the last year');
                if (totalEl) totalEl.textContent = total + ' contributions in the last year';
            })
            .catch(function() {
                grid.setAttribute('aria-label', 'GitHub contribution activity could not be loaded');
                if (totalEl) totalEl.textContent = 'See activity on github.com/' + user;
            });
    })();

    console.log('✅ script.js loaded successfully');

})();