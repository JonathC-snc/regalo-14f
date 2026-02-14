const fechaReencuentro = new Date("February, 27 2026 18:00:00").getTime();

const timer = setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaReencuentro - ahora;

    // Cálculos matemáticos para días, horas, minutos y segundos
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

    // Mostrar en el HTML
    document.getElementById("days").innerText = dias;
    document.getElementById("hours").innerText = horas;
    document.getElementById("minutes").innerText = minutos;
    document.getElementById("seconds").innerText = segundos;

    // Si la cuenta regresiva termina
    if (distancia < 0) {
        clearInterval(timer);
        document.getElementById("timer").innerHTML = "¡ESTOY CONTIGO! ❤️";
    }
}, 1000);

// 2. ANIMACIÓN AL HACER SCROLL (INTERSECTION OBSERVER)
// Esto detecta cuando las secciones entran en la pantalla
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

// --- CONTROL DE MÚSICA ---
const audio = document.getElementById("musica");
const botonMusica = document.getElementById("boton-musica");

// Bajamos el volumen al 50% para que no asuste
audio.volume = 0.5; 

botonMusica.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        botonMusica.innerHTML = "⏸️ Pausa"; // Cambia el texto
        botonMusica.classList.add("playing"); // Activa la animación CSS
    } else {
        audio.pause();
        botonMusica.innerHTML = "🎵 Play Música";
        botonMusica.classList.remove("playing");
    }
});

// INTENTO DE AUTOPLAY (Truco extra)
// A veces, si el usuario hace clic en CUALQUIER parte de la página,
// podemos aprovechar para arrancar el audio si aún no ha empezado.
document.body.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        botonMusica.innerHTML = "⏸️ Pausa";
        botonMusica.classList.add("playing");
    }
}, { once: true }); // { once: true } significa que este truco solo se ejecuta el primer clic

// Seleccionamos todas las secciones con clase 'memory'
const hiddenElements = document.querySelectorAll('.memory');
hiddenElements.forEach((el) => observer.observe(el));