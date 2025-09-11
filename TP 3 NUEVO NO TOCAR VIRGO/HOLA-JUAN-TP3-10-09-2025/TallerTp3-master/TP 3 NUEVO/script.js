 const audio = document.getElementById("audioPlayer");
  const playBtn = document.querySelector(".playIcon img");
  const progressBar = document.querySelector(".progress");
  const progressContainer = document.querySelector(".progressBar");

  let isPlaying = false;

  // Play/Pause
  playBtn.addEventListener("click", () => {
    if (isPlaying) {
      audio.pause();
      playBtn.src = "images/playIcon.png"; // ícono play
    } else {
      audio.play();
      playBtn.src = "images/pauseIcon.png"; // cambia al ícono pause
    }
    isPlaying = !isPlaying;
  });

  // Actualizar progreso mientras suena la música
  audio.addEventListener("timeupdate", () => {
    const percentage = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = percentage + "%";
  });

  // Permitir hacer click en la barra para saltar en el tiempo
  progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
  });


/* ZONA DE PRUEBAS CARRUSEL 2 */






/* FIN ZONA DE PRUEBAS CARRUSEL 2 */































/* zona de pruebas carrusel 3 */

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card2");
    const carousel = document.getElementById("carousel");
    const backButtons = document.querySelectorAll(".back-button");

    // Clic en tarjetas
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const targetId = card.getAttribute("data-target");
            const targetSlide = carousel.querySelector(`.carousel-slide[data-id="${targetId}"]`);
            
            if (targetSlide) {
                targetSlide.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Clic en botones de volver
    backButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");
            const targetSlide = carousel.querySelector(`.carousel-slide[data-id="${targetId}"]`);
            
            if (targetSlide) {
                targetSlide.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});

const track = document.querySelector(".mini-carousel-track");
const prevBtn = document.querySelector(".mini-prev");
const nextBtn = document.querySelector(".mini-next");
const images = document.querySelectorAll(".mini-carousel-track .mini-item");

let currentIndex = 0;

function updateMiniCarousel() {
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateMiniCarousel();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateMiniCarousel();
});







/* fin zona de pruebas carrusel 3 */


/*   ZONA DE PRUEBAS NUCLEO 4
  ADVERTENCIA: HEHCO CON CHAT GPT */

const scrollWrapper = document.getElementById("scrollWrapper");
  const thumb = document.getElementById("customThumb");
  const scrollbar = document.querySelector(".custom-scrollbar");

  function updateThumb() {
    const ratio = scrollWrapper.scrollLeft / (scrollWrapper.scrollWidth - scrollWrapper.clientWidth);
    const maxThumbPos = scrollbar.clientWidth - thumb.clientWidth;
    thumb.style.left = ratio * maxThumbPos + "px";
  }

  scrollWrapper.addEventListener("scroll", updateThumb);

  // Drag manual del thumb
  let isDragging = false;
  thumb.addEventListener("mousedown", () => isDragging = true);
  document.addEventListener("mouseup", () => isDragging = false);
  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const rect = scrollbar.getBoundingClientRect();
    let x = e.clientX - rect.left - thumb.clientWidth / 2;
    x = Math.max(0, Math.min(x, rect.width - thumb.clientWidth));
    thumb.style.left = x + "px";
    const ratio = x / (rect.width - thumb.clientWidth);
    scrollWrapper.scrollLeft = ratio * (scrollWrapper.scrollWidth - scrollWrapper.clientWidth);
  });

  updateThumb(); // inicializa

  /* TERMINA ZONA DE PRUEBAS NUCLEO 4 */

