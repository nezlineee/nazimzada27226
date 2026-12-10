const scene = document.querySelector(".scene");
const landscape = document.querySelector(".landscape");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (scene && landscape && !motionPreference.matches && window.matchMedia("(pointer: fine)").matches) {
  let frame = 0;

  scene.addEventListener("pointermove", (event) => {
    if (frame) {
      cancelAnimationFrame(frame);
    }

    frame = requestAnimationFrame(() => {
      const bounds = scene.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

      landscape.style.setProperty("--landscape-x", `${offsetX * -8}px`);
      landscape.style.setProperty("--landscape-y", `${offsetY * -4}px`);
      frame = 0;
    });
  });

  scene.addEventListener("pointerleave", () => {
    landscape.style.setProperty("--landscape-x", "0px");
    landscape.style.setProperty("--landscape-y", "0px");
  });
}

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const discoveries = Array.from(document.querySelectorAll("[data-discovery]"));
const progressTrack = document.querySelector(".progress-track");
const progressCount = document.querySelector("#progress-count");
const progressFill = document.querySelector("#progress-fill");
const progressMessage = document.querySelector("#progress-message");

if (discoveries.length && progressTrack && progressCount && progressFill && progressMessage) {
  const found = new Set();
  progressTrack.setAttribute("aria-valuemax", String(discoveries.length));

  discoveries.forEach((button, index) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const detail = document.getElementById(button.getAttribute("aria-controls"));

      if (!detail) {
        return;
      }

      button.setAttribute("aria-expanded", String(!expanded));
      button.lastElementChild.textContent = expanded ? "＋" : "✓";
      detail.hidden = expanded;

      if (!expanded) {
        found.add(index);
      }

      const count = found.size;
      progressCount.textContent = `${count} of ${discoveries.length}`;
      progressTrack.setAttribute("aria-valuenow", String(count));
      progressFill.style.width = `${(count / discoveries.length) * 100}%`;
      progressMessage.textContent = count === discoveries.length
        ? "Every village stop discovered. Thank you for exploring!"
        : count === 0
          ? "Choose any signpost to begin exploring."
          : `${discoveries.length - count} more ${discoveries.length - count === 1 ? "discovery" : "discoveries"} to find.`;
    });
  });
}
