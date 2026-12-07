export function iniciarMovimento() {
  const controller = new AbortController();
  const { signal } = controller;
  const bar = document.querySelector(".cab");
  const cover = document.querySelector(".campanha");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let anchor = scrollY;
  let queued = false;
  function paint() {
    queued = false;
    const y = Math.max(0, scrollY);
    const progress = Math.min(1, y / Math.min(innerHeight * .5, 360));
    bar.style.setProperty("--vidro", progress * progress * (3 - 2 * progress));
    if (y < 64 || anchor - y > 9) {
      bar.dataset.hidden = "false";
      anchor = y;
    } else if (y - anchor > 15) {
      bar.dataset.hidden = "true";
      anchor = y;
    }
    cover.style.setProperty("--profundidade", Math.min(60, y * .12) + "px");
  }
  function queue() {
    if (!queued) queued = requestAnimationFrame(paint);
  }
  addEventListener("scroll", queue, {passive:true, signal});
  addEventListener("resize", queue, {signal});
  paint();
  // A perspectiva estreita uma extremidade da imagem e acompanha a direção do gesto.
  let previousY = scrollY;
  let lastFrame = 0;
  let bend = 0;
  let animation = 0;
  const root = document.documentElement;
  function animateGenie(time) {
    const elapsed = Math.max(1, Math.min(48, time - lastFrame));
    const distance = scrollY - previousY;
    const velocity = Math.max(-1, Math.min(1, distance / elapsed / 2));
    previousY = scrollY;
    lastFrame = time;
    bend += (velocity - bend) * (1 - Math.exp(-elapsed / 82));
    if (reduced.matches || (!distance && Math.abs(bend) < .004)) {
      root.style.removeProperty("--genie-angle");
      root.style.removeProperty("--genie-stretch");
      bend = 0;
      animation = 0;
      return;
    }
    root.style.setProperty("--genie-angle", (bend * 7).toFixed(3) + "deg");
    root.style.setProperty("--genie-stretch", (1 + Math.abs(bend) * .035).toFixed(4));
    animation = requestAnimationFrame(animateGenie);
  }
  addEventListener("scroll", () => {
    if (reduced.matches) {
      previousY = scrollY;
    } else if (!animation) {
      lastFrame = performance.now() - 16;
      animation = requestAnimationFrame(animateGenie);
    }
  }, {passive:true, signal});
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("visivel");
      observer.unobserve(entry.target);
    }
  }, {threshold:.06});
  document.querySelectorAll(".produto,.manifesto h2,.manifesto p,.rodape-marca").forEach(el => {
    el.classList.add("entrada"); observer.observe(el);
  });
  // Amortece os passos da roda. Gestos contínuos de trackpad e toque seguem nativos.
  let frame = 0, goal = scrollY;
  function stop() {cancelAnimationFrame(frame); frame = 0;}
  let position = scrollY;
  let lastStep = 0;
  function step(time) {
    const elapsed = Math.max(1, Math.min(50, time - lastStep));
    lastStep = time;
    const damping = goal === 0 ? 145 : 105;
    position += (goal - position) * (1 - Math.exp(-elapsed / damping));
    const arrived = Math.abs(goal - position) < .65;
    scrollTo({top: arrived ? goal : position, behavior:"instant"});
    frame = arrived ? 0 : requestAnimationFrame(step);
  }
  addEventListener("wheel", e => {
    if (reduced.matches || e.ctrlKey || e.shiftKey || e.deltaX || !e.cancelable ||
        e.target.closest("dialog,input,textarea,select") || (e.deltaMode === 0 && Math.abs(e.deltaY) < 50)) {
      stop(); return;
    }
    e.preventDefault();
    const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    const max = document.documentElement.scrollHeight - innerHeight;
    goal = Math.max(0, Math.min(max, (frame ? goal : scrollY) + e.deltaY * factor));
    if (!frame) {
      position = scrollY;
      lastStep = performance.now();
      frame = requestAnimationFrame(step);
    }
  }, {passive:false, signal});
  for (const event of ["pointerdown","touchstart","keydown"]) addEventListener(event,stop,{passive:true, signal});
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(queued);
    cancelAnimationFrame(animation);
    stop();
    root.style.removeProperty("--genie-angle");
    root.style.removeProperty("--genie-stretch");
  };
}
