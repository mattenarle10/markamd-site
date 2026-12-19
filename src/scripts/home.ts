// Homepage-only browser behavior: nav border, copy affordances, platform labels,
// and the multi-platform download menu.

const nav = document.querySelector(".nav");
if (nav) {
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy ?? "";
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add("is-copied");
      window.setTimeout(() => btn.classList.remove("is-copied"), 1400);
    } catch (err) {
      console.error("[markamd-site] clipboard write failed", err);
    }
  });
});

if (/Windows/i.test(navigator.userAgent)) {
  const swap = (el: Element) => {
    el.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent) {
        const t = node.textContent;
        if (/⌘|⌥|⇧/.test(t)) {
          node.textContent = t
            .replace(/⌘\s*⇧\s*/g, "Ctrl+Shift+")
            .replace(/⌘\s*⌥\s*/g, "Ctrl+Alt+")
            .replace(/⌘\s*/g, "Ctrl+")
            .replace(/⌥\s*/g, "Alt+")
            .replace(/⇧\s*/g, "Shift+");
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        swap(node as Element);
      }
    });
  };
  swap(document.body);
}

(() => {
  const dl = document.querySelector<HTMLElement>("[data-dl]");
  if (!dl) return;

  const primary = dl.querySelector<HTMLAnchorElement>("[data-dl-primary]");
  const toggle = dl.querySelector<HTMLButtonElement>("[data-dl-toggle]");
  const menu = dl.querySelector<HTMLElement>("[data-dl-menu]");
  if (!primary || !toggle || !menu) return;

  const rows = Array.from(menu.querySelectorAll<HTMLAnchorElement>(".dl__row"));
  const ua = navigator.userAgent;
  const winHref = dl.dataset.windows || dl.dataset.releases || "";
  const linuxHref = dl.dataset.linux ?? "";

  // iPadOS can report the desktop Mac user agent.
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/.test(ua) && (navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches));
  let chosen = mobile ? "mobile" : "mac";
  if (!mobile && /Windows/i.test(ua) && winHref) chosen = "windows";
  else if (!mobile && /Linux/i.test(ua) && linuxHref) chosen = "linux";

  dl.dataset.os = chosen;

  const otherDownloads = document.querySelectorAll<HTMLAnchorElement>("[data-platform-download]");
  const selectDownload = (row: string, href: string, label: string) => {
    for (const link of [primary, ...otherDownloads]) {
      link.href = href;
      link.setAttribute("aria-label", label);
    }
    for (const item of rows) {
      item.dataset.active = String(item.dataset.dlRow === row && !item.classList.contains("dl__row--soon"));
    }
  };

  if (mobile) {
    selectDownload("", dl.dataset.releases || primary.href, "view desktop downloads on GitHub");
    toggle.setAttribute("aria-label", "choose desktop version");
  } else if (chosen === "windows") {
    const arm = menu.querySelector<HTMLAnchorElement>('[data-dl-row="windows-arm64"]');
    const label = primary.querySelector(".dl__pl--windows");
    const selectWindows = (row: string, href: string, arch: string) => {
      const text = arch ? "Windows " + arch : "download for Windows";
      if (label) label.textContent = text;
      selectDownload(row, href, arch ? "download for " + text : text);
    };
    selectWindows("windows", winHref, dl.dataset.windows ? "x64" : "");

    // Client hints are optional. Keep x64 and the manual picker usable without them.
    const { userAgentData } = navigator as Navigator & {
      userAgentData?: {
        getHighEntropyValues(keys: string[]): Promise<{ architecture?: string; bitness?: string }>;
      };
    };
    if (arm && userAgentData?.getHighEntropyValues) {
      void userAgentData.getHighEntropyValues(["architecture", "bitness"])
        .then(({ architecture, bitness }) => {
          if (architecture === "arm" && bitness === "64") selectWindows("windows-arm64", arm.href, "ARM64");
        })
        .catch(() => { /* The browser can decline high-entropy hints. */ });
    }
  } else if (chosen === "linux") {
    selectDownload("linux", linuxHref, "download for Linux");
  } else {
    selectDownload("mac", primary.href, "download for macOS");
  }

  const positionMenu = () => {
    const anchor = dl.getBoundingClientRect();
    const panel = dl.closest(".story__panel")?.getBoundingClientRect();
    const navBottom = nav?.getBoundingClientRect().bottom ?? 0;
    const top = Math.max(12, navBottom + 8, panel ? panel.top + 12 : 0);
    const bottom = Math.min(window.innerHeight - 12, panel ? panel.bottom - 12 : window.innerHeight);
    const below = Math.max(0, bottom - anchor.bottom - 8);
    const above = Math.max(0, anchor.top - top - 8);
    const openAbove = below < menu.scrollHeight + 2 && above > below;

    dl.dataset.placement = openAbove ? "above" : "below";
    menu.style.maxHeight = `${openAbove ? above : below}px`;

    const left = Math.max(16, panel ? panel.left + 16 : 0);
    const right = Math.min(window.innerWidth - 16, panel ? panel.right - 16 : window.innerWidth);
    menu.style.left = `${Math.max(left, Math.min(anchor.left, right - menu.offsetWidth)) - anchor.left}px`;
  };

  const setOpen = (open: boolean) => {
    if (open === isOpen()) return;
    dl.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      positionMenu();
      window.requestAnimationFrame(() => {
        if (!isOpen()) return;
        const target =
          menu.querySelector<HTMLAnchorElement>('.dl__row[data-active="true"]:not(.dl__row--soon)') ??
          rows.find((r) => !r.classList.contains("dl__row--soon"));
        target?.focus({ preventScroll: true });
        if (target) menu.scrollTop = Math.max(0, target.offsetTop + target.offsetHeight - menu.clientHeight);
      });
    } else if (menu.contains(document.activeElement)) {
      toggle.focus({ preventScroll: true });
    }
  };
  const isOpen = () => dl.dataset.open === "true";

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  document.addEventListener("click", (e) => {
    if (!dl.contains(e.target as Node)) setOpen(false);
  });

  menu.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a")) setOpen(false);
  });
  dl.addEventListener("focusout", (e) => {
    // Safari blurs the focused menu row before a tap on the toggle. Let
    // the click handle pointer dismissal when there's no new focus target.
    if (e.relatedTarget instanceof Node && !dl.contains(e.relatedTarget)) setOpen(false);
  });
  window.addEventListener("scroll", () => setOpen(false), { passive: true });
  window.addEventListener("resize", () => setOpen(false));

  dl.addEventListener("keydown", (e) => {
    const focusables = rows.filter((r) => !r.classList.contains("dl__row--soon"));
    const currentIdx = focusables.findIndex((r) => r === document.activeElement);

    if (e.key === "Escape") {
      setOpen(false);
      toggle.focus();
      return;
    }
    if (!isOpen() && (e.key === "ArrowDown" || e.key === "Enter") && e.target === toggle) {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (!isOpen()) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = focusables[(currentIdx + 1 + focusables.length) % focusables.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = focusables[(currentIdx - 1 + focusables.length) % focusables.length];
      prev?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      focusables[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      focusables[focusables.length - 1]?.focus();
    }
  });
})();
