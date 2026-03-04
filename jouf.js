// ===== JavaScript لصفحة منطقة الجوف =====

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
    }, { threshold: 0.12 });

    document.querySelectorAll('.city-card, .feature-item, .about-text, .section-header')
        .forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(28px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

    // ===== تأثير الهيدر =====
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        header.style.background = window.scrollY > 50
            ? 'rgba(13, 13, 13, 0.98)'
            : 'rgba(13, 13, 13, 0.92)';
    });

    // ===== عداد الإحصائيات =====
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const isK = text.includes('K');
                const hasPlus = text.includes('+');
                const rawNum = text.replace(/[,+K]/g, '');
                if (!isNaN(rawNum) && rawNum !== '') {
                    const target = parseInt(rawNum);
                    let current = 0;
                    const increment = target / 45;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = Math.floor(current).toLocaleString('ar') + (isK ? 'K' : '') + (hasPlus ? '+' : '');
                    }, 45);
                }
                statsObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hero-stat .num').forEach(stat => statsObserver.observe(stat));

    console.log('✅ صفحة منطقة الجوف جاهزة');
});
