// ===== JavaScript خاص بمدينة دومة الجندل =====

document.addEventListener('DOMContentLoaded', function () {

    // ===== تأثير الظهور التدريجي =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, i * 120);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.landmark-card, .info-card, .content-main p, .highlight-box')
        .forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
            observer.observe(el);
        });

    // ===== تأثير الهيدر =====
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        header.style.background = window.scrollY > 80
            ? 'rgba(13, 13, 13, 0.98)'
            : 'rgba(13, 13, 13, 0.92)';
    });

    // ===== تأثير تحويم المعالم =====
    document.querySelectorAll('.landmark-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.landmark-icon');
            if (icon) {
                icon.style.transform = 'scale(1.25) rotate(-6deg)';
                icon.style.transition = 'transform 0.35s ease';
            }
        });
        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.landmark-icon');
            if (icon) icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // ===== شريط حقائق دومة الجندل =====
    const facts = [
        { icon: '🏰', text: 'قلعة مارد في دومة الجندل ذُكرت في كتب التاريخ العربي القديم' },
        { icon: '🕌', text: 'مسجد عمر بن الخطاب في دومة الجندل من أقدم المساجد في الجزيرة العربية' },
        { icon: '🏺', text: 'دومة الجندل كانت محطة رئيسية لقوافل التجارة القديمة' },
        { icon: '📜', text: 'تاريخ دومة الجندل يمتد لأكثر من ثلاثة آلاف عام' }
    ];

    const ticker = document.createElement('div');
    ticker.style.cssText = `
        background: rgba(200, 160, 80, 0.06);
        border-top: 1px solid rgba(200, 160, 80, 0.15);
        border-bottom: 1px solid rgba(200, 160, 80, 0.15);
        padding: 12px 24px;
        text-align: center;
    `;

    const factText = document.createElement('div');
    factText.style.cssText = `font-size: 0.88rem; color: #a0998a; transition: opacity 0.5s ease;`;

    let idx = 0;
    function showFact() {
        factText.style.opacity = '0';
        setTimeout(() => {
            factText.textContent = `${facts[idx].icon}  ${facts[idx].text}`;
            factText.style.opacity = '1';
            idx = (idx + 1) % facts.length;
        }, 500);
    }

    ticker.appendChild(factText);
    showFact();
    setInterval(showFact, 4500);

    const hero = document.querySelector('.city-hero');
    if (hero) hero.parentNode.insertBefore(ticker, hero.nextSibling);

    // ===== تأثير الجسيمات التاريخية =====
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100%;
        pointer-events: none;
        z-index: 0;
        opacity: 0.04;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 25 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.4 - 0.1
    }));

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#c8a050';
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        });
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    console.log('✅ صفحة دومة الجندل جاهزة');
});
