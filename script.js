// Configuración tsParticles para pétalos cayendo
const petalsConfig = {
    background: { color: { value: "transparent" } },
    fullScreen: { enable: true, zIndex: -1 },
    particles: {
        number: { value: 0 }, // Sin partículas iniciales, solo del emisor
        color: { value: ["#ff69b4", "#ffc0cb", "#ff1493", "#db7093"] }, // Rosas suaves
        move: {
            decay: 0.02,
            direction: "bottom",
            enable: true,
            speed: { min: 1, max: 3 },
            gravity: { enable: true, acceleration: 1 },
            outModes: { default: "destroy" }
        },
        opacity: {
            value: { min: 0.5, max: 0.8 },
            animation: { enable: true, speed: 1, sync: false, startValue: "max", destroy: "min" }
        },
        size: { value: { min: 8, max: 16 }, animation: { enable: true, speed: 2 } },
        rotate: {
            value: { min: 0, max: 360 },
            direction: "random",
            animation: { enable: true, speed: 30 }
        },
        tilt: {
            direction: "random",
            enable: true,
            value: { min: 0, max: 360 },
            animation: { enable: true, speed: 20 }
        },
        wobble: { // Efecto viento
            distance: 10,
            enable: true,
            speed: { min: -5, max: 5 }
        },
        shape: {
            type: ["image"],
            options: {
                image: [
                    {
                        src: "https://purepng.com/public/uploads/large/purepng.com-petalsflowerpetalpetal-rosesflower-1701527445060k3j0i.png", // Pétalo rosa PNG (público)
                        width: 32,
                        height: 32,
                        particles: { size: { value: 12 } }
                    },
                    {
                        src: "https://www.pngall.com/wp-content/uploads/2016/04/Rose-Petal-PNG-Clipart.png", // Otro pétalo (público)
                        width: 32,
                        height: 32,
                        particles: { size: { value: 12 } }
                    }
                ]
            }
        }
    },
    emitters: { // Emisor continuo desde arriba
        position: { x: 50, y: 0 },
        rate: { quantity: 2, delay: 0.1 },
        life: { duration: 0, count: 0 }, // Infinito
        size: { width: 100, height: 0 } // Ancho full para distribución horizontal
    }
};

// Cargar tsParticles
tsParticles.load("petals", petalsConfig).then(() => {
    console.log("Pétalos tsParticles cargados correctamente.");
}).catch(error => {
    console.error("Error cargando tsParticles:", error);
});

// RSVP
function submitRSVP(attendance) {
    const guests = document.getElementById('guests').value;
    const message = document.getElementById('message').value;
    const response = attendance === 'yes' ? '¡Gracias por confirmar tu asistencia! 🎉' : 'Entendemos, ¡ojalá nos veamos pronto! 💕';
    alert(`${response}\nInvitados: ${guests}\nMensaje: ${message || 'Ninguno'}\nContacta a Sra. Gilda Acevedo para detalles.`);
}

// Modal
function openModal() {
    document.getElementById('giftModal').style.display = 'flex';
    document.getElementById('giftModal').setAttribute('aria-hidden', 'false');
}
function closeModal() {
    const modal = document.getElementById('giftModal');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });