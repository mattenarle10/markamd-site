// Keep one native scroll position. On wide desktops the sticky track travels
// one panel per viewport. Touch, short screens and reduced motion stay vertical.
function setupStory() {
  const story = document.querySelector<HTMLElement>("[data-story]");
  const track = story?.querySelector<HTMLElement>(".story__track");
  if (!story || !track) return;

  const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-story-panel]"));
  const links = Array.from(story.querySelectorAll<HTMLAnchorElement>("[data-story-link]"));
  const desktop = matchMedia("(min-width: 1100px) and (min-height: 690px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let horizontal = false;
  let step = 0;
  let active = -1;

  let position = 0;
  let target = 0;
  let velocity = 0;
  let frame = 0;
  let lastTime = 0;
  let settled = 0;
  let settleTimer: number | undefined;

  // Drive the track, the chapter indicator and the reveals from the same frame.
  const reveals = Array.from(track.querySelectorAll<HTMLElement>(
    ".story__product-preview, .story__steps li, .story__panel--cta .story__copy"
  )).map(element => ({
    element,
    chapter: panels.indexOf(element.closest<HTMLElement>("[data-story-panel]")!),
    shift: element.matches(".story__product-preview") ? -28 : 28,
  }));

  const render = () => {
    const index = Math.round(position);
    track.style.transform = `translate3d(${-100 * position}%, 0, 0)`;
    for (const { element, chapter, shift } of reveals) {
      const distance = Math.min(1, Math.abs(position - chapter));
      element.style.translate = `0 ${distance * shift}px`;
      element.style.opacity = String(1 - distance * 0.55);
    }
    if (index === active) return;
    active = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  };

  // A critically damped spring keeps velocity continuous when the wheel
  // changes direction or the destination shifts to a chapter boundary.
  const tick = (now: number) => {
    const dt = Math.max(0, Math.min(now - lastTime, 50)) / 1000;
    lastTime = now;
    const offset = position - target;
    const rate = 13.5 / Math.sqrt(Math.max(1, Math.abs(offset)));
    const decay = Math.exp(-rate * dt);
    const change = (velocity + rate * offset) * dt;
    position = target + (offset + change) * decay;
    velocity = (velocity - rate * change) * decay;
    if (Math.abs(position - target) < 0.0002 && Math.abs(velocity) < 0.004) {
      position = target;
      velocity = frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    render();
  };

  const move = (destination: number) => {
    target = destination;
    if (frame || position === target) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    velocity = frame = 0;
  };

  const goTo = (index: number, behavior: "instant" | "smooth" = "instant") => {
    if (!horizontal || !panels[index]) return;
    window.clearTimeout(settleTimer);
    settleTimer = undefined;
    settled = index;
    // Sync the native scrollbar immediately. Only the playhead animates.
    window.scrollTo({ top: index * step, behavior: "instant" });
    if (behavior === "instant") {
      stop();
      position = target = index;
      render();
    } else {
      move(index);
    }
  };

  const onScroll = () => {
    if (!horizontal) return;
    const progress = Math.max(0, Math.min(panels.length - 1, window.scrollY / step));
    if (progress === settled && settleTimer === undefined) return;
    window.clearTimeout(settleTimer);
    // Aim at a complete chapter as soon as a stroke is intentional. Wait
    // for momentum to stop before aligning the scrollbar, so the tail of a
    // trackpad flick can't start a second transition.
    const delta = progress - settled;
    const nearest = Math.round(progress);
    const advance = nearest === settled && Math.abs(delta * step) >= 90;
    const chapter = advance ? settled + Math.sign(delta) : nearest;
    move(chapter === settled ? progress : chapter);
    settleTimer = window.setTimeout(() => goTo(chapter, "smooth"), 280);
  };

  // A sideways trackpad gesture follows the same scroll position. Leave
  // vertical scrolling, zoom and browser shortcuts to the browser.
  const pan = (event: WheelEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || !event.cancelable || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (event.target instanceof Element && event.target.closest("[role=menu]")) return;
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? step : event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
    const delta = event.deltaX * scale;
    if ((delta < 0 && window.scrollY <= 0) || (delta > 0 && window.scrollY >= (panels.length - 1) * step)) return;
    event.preventDefault();
    window.scrollBy({ top: delta, behavior: "instant" });
  };

  const layout = () => {
    if (!desktop.matches && !horizontal) return;
    const previous = horizontal
      ? Math.round(position)
      : panels.findLastIndex(panel => panel.getBoundingClientRect().top <= window.innerHeight / 2);
    const entering = !horizontal;
    horizontal = desktop.matches;
    story.classList.toggle("is-horizontal", horizontal);
    if (!horizontal) {
      window.clearTimeout(settleTimer);
      settleTimer = undefined;
      stop();
      for (const { element } of reveals) {
        element.style.removeProperty("translate");
        element.style.removeProperty("opacity");
      }
      story.removeEventListener("wheel", pan);
      track.style.removeProperty("transform");
      story.style.removeProperty("height");
      panels[previous]?.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }
    if (entering) story.addEventListener("wheel", pan, { passive: false });
    if (!entering && step === window.innerHeight) return;
    step = window.innerHeight;
    story.style.height = `${step * panels.length}px`;
    goTo(Math.max(0, previous));
  };

  const followHash = () => goTo(panels.findIndex(panel => "#" + panel.id === location.hash));
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#story-"]').forEach(link => {
    link.addEventListener("click", event => {
      if (!horizontal || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const index = panels.findIndex(panel => "#" + panel.id === link.hash);
      if (index < 0) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      if (event.detail === 0) {
        panels[index].tabIndex = -1;
        panels[index].focus({ preventScroll: true });
      }
      goTo(index, "smooth");
    });
  });

  // Browser focus scrolling cannot reveal controls inside a clipped track.
  track.addEventListener("focusin", event => {
    if (!horizontal || !(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
    const panel = event.target.closest<HTMLElement>("[data-story-panel]");
    if (panel && event.target !== panel) goTo(panels.indexOf(panel));
  });
  window.addEventListener("keydown", event => {
    if (!horizontal || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable], [role=menu], [role=tablist]")) return;
    const next = ["ArrowRight", "PageDown"].includes(event.key);
    if (!next && !["ArrowLeft", "PageUp"].includes(event.key)) return;
    event.preventDefault();
    goTo(Math.round(target) + (next ? 1 : -1), "smooth");
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", layout);
  desktop.addEventListener("change", layout);
  window.addEventListener("hashchange", followHash);
  window.addEventListener("pageshow", onScroll);
  layout();
  followHash();
}

setupStory();
