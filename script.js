/**
 * SAN VALENTIN ULTRA - SCRIPT PROFESIONAL
 * Gestión de Audio YouTube + Motor de Partículas Hi-Density
 */

var player;
var audioIniciado = false;

// 1. Carga de YouTube con Promesa
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(tag);

function onYouTubeIframeAPIReady() {
    player = new YT.Player('yt-player', {
        height: '0', width: '0',
        videoId: 'gwyjDa3eZig',
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'gwyjDa3eZig',
            'playsinline': 1
        },
        events: {
            'onReady': (e) => { console.log("Sistema de audio listo."); }
        }
    });
}

// 2. Motor de Partículas de Alta Densidad
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Creamos 150 partículas para mayor carga visual
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

class Particle {
    constructor(x, y, isExplosion = false) {
        this.reset(x, y, isExplosion);
    }

    reset(x, y, isExplosion) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || (isExplosion ? y : canvas.height + 20);
        this.size = Math.random() * 4 + 2;
        this.speedX = isExplosion ? (Math.random() - 0.5) * 15 : (Math.random() - 0.5) * 3;
        this.speedY = isExplosion ? (Math.random() - 0.5) * 15 : Math.random() * -2 - 1;
        this.opacity = Math.random() * 0.8 + 0.2;
        this.color = Math.random() > 0.5 ? '#bd1f36' : '#ffffff';
        this.isHeart = Math.random() > 0.4;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.005;

        if (this.opacity <= 0 || this.y < -20) {
            this.reset();
        }
    }

    draw() {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        if (this.isHeart) {
            this.drawHeart(this.x, this.y, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawHeart(x, y, size) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x - size, y - size, x - size * 2, y + size / 3, x, y + size * 2);
        ctx.bezierCurveTo(x + size * 2, y + size / 3, x + size, y - size, x, y);
        ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

// 3. Interacción Principal
document.getElementById('mainSeal').addEventListener('click', function() {
    const env = document.getElementById('envelope');
    
    if (!env.classList.contains('open')) {
        // Abrir sobre
        env.classList.add('open');

        // Disparar Audio
        if (player && player.playVideo) {
            player.setVolume(100);
            player.playVideo();
        }

        // Explosión Masiva de Partículas (Carga de proceso)
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle(window.innerWidth / 2, window.innerHeight / 2, true));
        }
    }
});

// Inicialización
initParticles();
animate();
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
