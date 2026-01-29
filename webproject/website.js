<<<<<<< HEAD
function scrollCarousel(distance) {
    const container = document.getElementById('scroll-container');
    
    if (!container) return; 

    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const currentScroll = container.scrollLeft;


    if (distance > 0 && (currentScroll + clientWidth) >= scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
    } 

    else if (distance < 0 && currentScroll <= 0) {
        container.scrollTo({ left: scrollWidth, behavior: 'smooth' });
    } 

    else {
        container.scrollBy({ left: distance, behavior: 'smooth' });
    }
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("scroll-container");
  const items = container.querySelectorAll(".carousel-item");
  const progress = document.getElementById("carousel-progress");

  items.forEach((_, i) => {
    const seg = document.createElement("button");
    seg.setAttribute("aria-label", `Go to slide ${i + 1}`);
    seg.addEventListener("click", () => {
      const gap = parseFloat(getComputedStyle(container).gap) || 0;
      const step = items[0].getBoundingClientRect().width + gap;
      container.scrollTo({ left: i * step, behavior: "smooth" });
    });
    progress.appendChild(seg);
  });

  function updateProgress() {
    const gap = parseFloat(getComputedStyle(container).gap) || 0;
    const step = items[0].getBoundingClientRect().width + gap;
    const index = Math.round(container.scrollLeft / step);

    [...progress.children].forEach((seg, i) => {
      seg.classList.toggle("active", i === index);
    });
  }

  container.addEventListener("scroll", () => requestAnimationFrame(updateProgress));
  window.addEventListener("resize", updateProgress);

  updateProgress();
});


let currentFontSize = 100; // percentage

function increaseFontSize() {
  if (currentFontSize < 150) {
    currentFontSize += 10;
    document.documentElement.style.fontSize = currentFontSize + "%";
    localStorage.setItem("fontSize", currentFontSize);
  }
}

function decreaseFontSize() {
  if (currentFontSize > 80) {
    currentFontSize -= 10;
    document.documentElement.style.fontSize = currentFontSize + "%";
    localStorage.setItem("fontSize", currentFontSize);
  }
}

// Load saved font size on page load
window.addEventListener("DOMContentLoaded", () => {
  const savedSize = localStorage.getItem("fontSize");
  if (savedSize) {
    currentFontSize = savedSize;
    document.documentElement.style.fontSize = currentFontSize + "%";
  }
});
=======
(() => {
  const root = document.getElementById("seSlider");
  if (!root) return;

  const track = root.querySelector(".se-track");
  const slides = root.querySelectorAll(".se-slide");
  const btnL = root.querySelector(".se-left");
  const btnR = root.querySelector(".se-right");

  let index = 0;

  function update() {
    const w = root.clientWidth;
    track.style.transform = `translateX(-${index * w}px)`;
  }

  btnL.addEventListener("click", () => {
    index = Math.max(0, index - 1);
    update();
  });

  btnR.addEventListener("click", () => {
    index = Math.min(slides.length - 1, index + 1);
    update();
  });

  window.addEventListener("resize", update);
  update();
})();

>>>>>>> e784a7abf2a31d80a92ff61f7c9b3ab27e370377
