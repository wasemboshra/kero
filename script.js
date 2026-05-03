// Preloader
window.addEventListener('load', () => {
    const intro = document.getElementById('intro');
    setTimeout(() => {
        intro.style.opacity = '0';
        setTimeout(() => intro.style.display = 'none', 1000);
        handleReveal();
    }, 2000);
});

// Countdown
const targetDate = new Date("May 28, 2026 19:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.innerHTML = `
            <div class="time-block"><span class="number">${d}</span><span class="label">يوم</span></div>
            <div class="time-block"><span class="number">${h}</span><span class="label">ساعة</span></div>
            <div class="time-block"><span class="number">${m}</span><span class="label">دقيقة</span></div>
            <div class="time-block"><span class="number">${s}</span><span class="label">ثانية</span></div>
        `;
    }
}
setInterval(updateCountdown, 1000);

// Scroll Reveal
function handleReveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', handleReveal);

// Music Control
const audio = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicBtn.innerText = '||';
    } else {
        audio.pause();
        musicBtn.innerText = '♪';
    }
});

window.addEventListener('touchstart', () => {
    if(audio.paused && audio.currentTime === 0) audio.play();
}, {once: true});