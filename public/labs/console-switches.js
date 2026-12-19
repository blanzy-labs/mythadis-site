/* Mythadis mission-control light switches — purely decorative, no network or storage. */
(() => {
  const panel = document.querySelector(".mission-console--labs");
  if (!panel) return;

  const lamps = [...panel.querySelectorAll(".console-lamp[data-light]")];
  const switches = panel.querySelectorAll(".console-toggle[data-switch]");

  for (const toggle of switches) {
    toggle.addEventListener("click", () => {
      const nextState = toggle.getAttribute("aria-pressed") !== "true";
      toggle.setAttribute("aria-pressed", String(nextState));

      // Each colour has one light in each of the console's two three-light banks.
      for (const lamp of lamps) {
        if (lamp.dataset.light === toggle.dataset.switch) {
          lamp.dataset.lit = String(nextState);
        }
      }
    });
  }
})();
