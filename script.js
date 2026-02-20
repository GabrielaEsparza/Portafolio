document.addEventListener("DOMContentLoaded", () => {

  const track = document.querySelector(".carousel-track");
  const btnLeft = document.querySelector(".left");
  const btnRight = document.querySelector(".right");
  const container = document.querySelector(".carousel-container");

  let cards = document.querySelectorAll(".project-card");

  /* ===== CLONAR PARA LOOP INFINITO ===== */
  const firstClone = cards[0].cloneNode(true);
  const lastClone = cards[cards.length - 1].cloneNode(true);

  track.appendChild(firstClone);
  track.insertBefore(lastClone, cards[0]);

  // Volvemos a seleccionar TODAS las cards (incluyendo clones)
  cards = document.querySelectorAll(".project-card");

  let index = 1;

  function updateCarousel(transition = true) {

    const cardWidth = cards[0].offsetWidth;
    const containerWidth = container.offsetWidth;
    const centerOffset = (containerWidth / 2) - (cardWidth / 2);
    const move = -(index * cardWidth - centerOffset);

    track.style.transition = transition 
      ? "transform 0.5s ease-in-out"
      : "none";

    track.style.transform = `translateX(${move}px)`;

    cards.forEach(card => card.classList.remove("active"));
    cards[index].classList.add("active");
  }

  /* ===== BOTÓN DERECHO ===== */
  btnRight.addEventListener("click", () => {
    if (index >= cards.length - 1) return;

    index++;
    updateCarousel();

    if (index === cards.length - 1) {
      setTimeout(() => {
        index = 1;
        updateCarousel(false);
      }, 500);
    }
  });

  /* ===== BOTÓN IZQUIERDO ===== */
  btnLeft.addEventListener("click", () => {
    if (index <= 0) return;

    index--;
    updateCarousel();

    if (index === 0) {
      setTimeout(() => {
        index = cards.length - 2;
        updateCarousel(false);
      }, 500);
    }
  });

  /* ===== FLIP ===== */
  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });

  updateCarousel();
});

