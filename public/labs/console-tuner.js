/* Mythadis channel tuner: tiny visual enhancement, no navigation or network access. */
(() => {
  const panel = document.querySelector(".mission-console--labs");
  const tuner = panel?.querySelector(".console-tuner");
  const readout = panel?.querySelector(".console-tuner-status");
  if (!tuner || !readout) return;

  const channels = [
    { label: "BEFORE YOU BUY", href: "/before-you-buy/" },
    { label: "HDF", href: "/labs/hdf/" },
    { label: "GROUND CONTROL", href: "/labs/ground-control/" },
    { label: "THE WIRE", href: "/wire/" },
  ];
  const screens = [...panel.querySelectorAll(".crt-screen-link")];
  const wireFeature = document.querySelector(".home-wire");
  const wireNavigation = document.querySelector('.nav a[href="/wire/"]');
  let channelIndex = 0;
  let degrees = 0;

  function displayChannel() {
    const current = channels[channelIndex];
    readout.textContent = "CH " + String(channelIndex + 1).padStart(2, "0") + " · " + current.label;
    for (const screen of screens) {
      screen.dataset.tuned = String(screen.getAttribute("href") === current.href);
    }
    if (wireFeature) wireFeature.dataset.tuned = String(current.href === "/wire/");
    if (wireNavigation) wireNavigation.dataset.tuned = String(current.href === "/wire/");
    tuner.style.setProperty("--tuner-rotation", degrees + "deg");
  }

  function tune(direction) {
    channelIndex = (channelIndex + direction + channels.length) % channels.length;
    degrees += direction * 45;
    displayChannel();
  }

  tuner.addEventListener("click", () => tune(1));
  tuner.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    tune(event.key === "ArrowRight" ? 1 : -1);
  });

  displayChannel();
})();
