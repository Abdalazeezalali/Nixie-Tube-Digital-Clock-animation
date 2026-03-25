function updateTime() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');

    updateDigit('h1', h[0]);
    updateDigit('h2', h[1]);
    updateDigit('m1', m[0]);
    updateDigit('m2', m[1]);
    updateDigit('s1', s[0]);
    updateDigit('s2', s[1]);
}

function updateDigit(id, newValue) {
    const element = document.getElementById(id);
    if (element.textContent !== newValue) {
        element.classList.remove('flicker');
        void element.offsetWidth;
        element.classList.add('flicker');

        element.style.transform = 'scale(1.1)';
        setTimeout(() => {
            element.textContent = newValue;
            element.style.transform = 'scale(1)';
        }, 75);
    }
}

document.addEventListener('mousedown', (e) => {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        createParticle(e.clientX, e.clientY);
    }
});

function createParticle(x, y) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = x + 'px';
    p.style.top = y + 'px';

    const size = Math.random() * 4 + 2 + 'px';
    p.style.setProperty('--size', size);

    const colors = ['#ff5e00', '#ff8c00', '#ffa500', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty('--color', color);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 200 + 50;
    const dx = Math.cos(angle) * distance + 'px';
    const dy = Math.sin(angle) * distance + 'px';

    p.style.setProperty('--dx', dx);
    p.style.setProperty('--dy', dy);

    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1500);
}

setInterval(updateTime, 1000);
updateTime();