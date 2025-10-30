const options: IntersectionObserverInit = {};

const callback: IntersectionObserverCallback = (entries) => {
  for (const entry of entries) {
    if (
      entry.isIntersecting &&
      entry.target.getAttribute("data-reveal-state") != "visible"
    ) {
      revealElem(entry.target as HTMLElement);
      observer.unobserve(entry.target);
    }
  }
};

const observer = new IntersectionObserver(callback, options);

document
  .querySelectorAll("[data-reveal]:not([data-reveal-parent]")
  .forEach((el) => {
    (el as HTMLElement).addEventListener(
      "transitionend",
      () => clearAttributes(el as HTMLElement),
      { once: true }
    );
    if (el.closest(":not([data-reveal-parent])") == el) {
      observer.observe(el);
    }
  });

function clearAttributes(elem: HTMLElement) {
  elem.removeAttribute("data-reveal");
  elem.removeAttribute("data-reveal-id");
  elem.removeAttribute("data-reveal-parent");
  elem.removeAttribute("data-reveal-state");
}

function revealElem(elem: HTMLElement) {
  elem.setAttribute("data-reveal-state", "visible");
  const parentId = elem.getAttribute("data-reveal-id");
  if (parentId) {
    document
      .querySelectorAll(`[data-reveal-parent="${parentId}"`)
      .forEach((el) => {
        el.setAttribute("data-reveal-state", "visible");
      });
  }
}
