const cursor = document.getElementById('cursor');
const audio = document.getElementById('bg-music');
const container = document.getElementById('main-content');
const volSlider = document.getElementById('volume-slider');
const opaSlider = document.getElementById('opacity-slider');

// 1. Custom Cursor & Particles
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    // Create particle
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    document.body.appendChild(particle);

    // Animate & Remove particle
    setTimeout(() => {
        particle.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${(Math.random() - 0.5) * 50}px) scale(0)`;
        particle.style.opacity = '0';
    }, 10);
    setTimeout(() => particle.remove(), 1000);
});

// 2. Start Bio (Entry)
function startBio() {
    document.getElementById('overlay').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('overlay').style.display = 'none';
        container.style.opacity = '1';
        container.style.transform = 'scale(1)';
        audio.play();
    }, 1000);
}

// 3. Sliders Logic
volSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

opaSlider.addEventListener('input', (e) => {
    container.style.backgroundColor = `rgba(0, 0, 0, ${e.target.value})`;
});

// Change title when user leaves the tab
window.onblur = function () {
    document.title = "come back yo!";
};

// Change title back when they return
window.onfocus = function () {
    document.title = "hexed's bio";
};