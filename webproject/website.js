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

