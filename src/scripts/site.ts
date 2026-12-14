import type { TransitionBeforeSwapEvent } from "astro:transitions/client";

// Keep the current selection during Astro navigation even when storage is blocked.
document.addEventListener("astro:before-swap", (event: TransitionBeforeSwapEvent) => {
  const { theme, accent } = document.documentElement.dataset;
  Object.assign(event.newDocument.documentElement.dataset, { theme, accent });
});

function syncThemeColor() {
  const color = getComputedStyle(document.documentElement).backgroundColor;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

function saveAppearance() {
  const { theme, accent } = document.documentElement.dataset;
  try {
    localStorage.setItem("msi-appearance", JSON.stringify({ theme, accent }));
  } catch {
    // The controls still work in memory.
  }
}

document.addEventListener("astro:page-load", () => {
  const picker = document.querySelector<HTMLElement>(".appearance");
  if (!picker) return;
  const root = document.documentElement;
  syncThemeColor();

  for (const input of picker.querySelectorAll<HTMLInputElement>('input[name="accent"]')) {
    input.checked = input.value === root.dataset.accent;
    input.onchange = () => {
      root.dataset.accent = input.value;
      saveAppearance();
    };
  }
  const button = picker.querySelector<HTMLButtonElement>(".theme-switch")!;
  button.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    syncThemeColor();
    saveAppearance();
  };
});
