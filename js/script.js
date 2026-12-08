// ===========================
// Scroll Reveal Animation
// ===========================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;

        const revealTop = section.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

window.addEventListener("load", revealSections);


// ===========================
// Statistics Counter
// ===========================

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    const statsSection = document.querySelector(".statistics");

    if (!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 120) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);

            let count = 0;

            const increment = Math.max(1, Math.ceil(target / 150));

            function updateCounter() {

                count += increment;

                if (count >= target) {

                    counter.textContent = target + "+";

                } else {

                    counter.textContent = count;

                    requestAnimationFrame(updateCounter);

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener("scroll", startCounter);

window.addEventListener("load", startCounter);

// ===========================
// Mobile Menu Toggle
// ===========================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", navMenu.classList.contains("active") ? "true" : "false");

    });

}


// Subtle pointer-responsive card depth (disabled for touch and reduced motion)
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".card, .about-card, .stat-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `translateY(-6px) perspective(900px) rotateX(${-y * 2}deg) rotateY(${x * 2}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

/* Hero globe parallax — pointer devices only; CSS motion remains active on touch devices. */
(() => {
  const scene = document.querySelector(".fx-universe");
  const hero = document.querySelector(".fx-hero");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!scene || !hero || reduceMotion || !finePointer) return;
  let frame = 0, targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  const planet = scene.querySelector(".fx-planet");
  const render = () => {
    currentX += (targetX - currentX) * .07;
    currentY += (targetY - currentY) * .07;
    scene.style.setProperty("--pointer-x", currentX.toFixed(2) + "px");
    scene.style.setProperty("--pointer-y", currentY.toFixed(2) + "px");
    if (planet) planet.style.translate = currentX * .35 + "px " + currentY * .35 + "px";
    if (Math.abs(targetX-currentX)>.05 || Math.abs(targetY-currentY)>.05) frame=requestAnimationFrame(render);
    else frame=0;
  };
  hero.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - .5) * 18;
    targetY = ((event.clientY - rect.top) / rect.height - .5) * 14;
    if (!frame) frame=requestAnimationFrame(render);
  }, {passive:true});
  hero.addEventListener("pointerleave", () => { targetX=0; targetY=0; if(!frame) frame=requestAnimationFrame(render); }, {passive:true});
})();
