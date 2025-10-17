const canvas = document.getElementById('background-canvas');
const ctx = canvas.getContext('2d');
const orbs = [];
const orbCount = 28;
const colors = ['#8db8ff', '#c3a8f8', '#f9a1c6', '#85d4ff'];
let width;
let height;
let devicePixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
let mouseX = 0;
let mouseY = 0;

class Orb {
    constructor() {
        this.reset(true);
    }

    reset(init = false) {
        const range = init ? 1 : 0.2;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = (Math.random() * 90 + 40) * devicePixelRatio;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.15 + 0.08;
        this.vx = (Math.random() - 0.5) * range;
        this.vy = (Math.random() - 0.5) * range;
    }

    update() {
        this.x += this.vx + (mouseX - width / 2) * 0.00007;
        this.y += this.vy + (mouseY - height / 2) * 0.00007;

        if (this.x < -this.radius || this.x > width + this.radius || this.y < -this.radius || this.y > height + this.radius) {
            this.reset();
        }
    }

    draw() {
        const gradient = ctx.createRadialGradient(this.x, this.y, this.radius * 0.1, this.x, this.y, this.radius);
        gradient.addColorStop(0, `${this.color}ff`);
        gradient.addColorStop(1, `${this.color}00`);
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(devicePixelRatio, devicePixelRatio);
}

function initOrbs() {
    orbs.length = 0;
    for (let i = 0; i < orbCount; i += 1) {
        orbs.push(new Orb());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    orbs.forEach((orb) => {
        orb.update();
        orb.draw();
    });
    requestAnimationFrame(animate);
}

function handleMouseMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
}

function handleTouchMove(event) {
    if (event.touches && event.touches.length > 0) {
        mouseX = event.touches[0].clientX;
        mouseY = event.touches[0].clientY;
    }
}

resizeCanvas();
initOrbs();
animate();

window.addEventListener('resize', () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    resizeCanvas();
    initOrbs();
});

document.addEventListener('mousemove', handleMouseMove);
document.addEventListener('touchmove', handleTouchMove, { passive: true });

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, {
    threshold: 0.55,
});

sections.forEach((section) => observer.observe(section));

const favoriteButtons = document.querySelectorAll('.favorite');
favoriteButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.classList.toggle('is-active');
        const icon = button.querySelector('i');
        if (button.classList.contains('is-active')) {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
        } else {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
        }
    });
});
