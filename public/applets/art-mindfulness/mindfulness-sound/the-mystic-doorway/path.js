const worlds = [
  [
    "The Whispering Gate",
    "spirit orbs",
    "",
    [0, 4, 7, 11, 9, 7, 4, 2, 7, 12],
    "The Ancient Path is Open",
    "Explore the Path",
  ],
  [
    "Firefly Bridge",
    "fireflies",
    "bridge",
    [7, 9, 12, 16, 14, 12, 9, 7, 9, 14],
    "Light under the mountain",
    "Enter the Cavern",
  ],
  [
    "The Singing Cavern",
    "crystal sparks",
    "cave",
    [0, 3, 7, 10, 14, 15, 14, 10, 7, 5],
    "A breeze from above",
    "Climb into Daybreak",
  ],
  [
    "The Dawn Tree",
    "sun seeds",
    "dawn",
    [0, 7, 9, 12, 14, 16, 19, 16, 14, 12],
    "The sun is up",
    "Stay for Sunrise",
  ],
];
const $ = (selector) => document.querySelector(selector);
const field = $("#orbContainer"),
  door = $("#mainDoor"),
  finish = $("#victoryScreen");
let level = 0,
  count = 0,
  muted = false,
  audio,
  master;
function chime(step, delay = 0, strength = 1) {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (muted || !Context) return;
  try {
    if (!audio) {
      audio = new Context();
      master = audio.createGain();
      master.connect(audio.destination);
      const echo = audio.createDelay(),
        tail = audio.createGain();
      echo.delayTime.value = 0.28;
      tail.gain.value = 0.13;
      master.connect(echo).connect(tail).connect(audio.destination);
    }
    if (audio.state === "suspended") void audio.resume().catch(() => {});
    const t = audio.currentTime + delay;
    const pitch =
      [293.665, 329.628, 261.626, 349.228][level] * 2 ** (step / 12);
    // A soft mallet, a slightly beating pair of fundamentals and quick glassy overtones.
    for (const [ratio, volume, decay] of [
      [1, 0.093, 2.9],
      [1.003, 0.039, 2.4],
      [2.01, 0.036, 1.45],
      [3.97, 0.012, 0.65],
      [5.44, 0.006, 0.28],
    ]) {
      const osc = audio.createOscillator(),
        envelope = audio.createGain();
      osc.frequency.value = pitch * ratio;
      envelope.gain.setValueAtTime(0.00001, t);
      envelope.gain.exponentialRampToValueAtTime(volume * strength, t + 0.014);
      envelope.gain.exponentialRampToValueAtTime(0.00001, t + decay);
      osc.connect(envelope).connect(master);
      osc.start(t);
      osc.stop(t + decay + 0.02);
    }
  } catch {
    /* The path stays playable if the browser declines audio. */
  }
}
$("#sound").onclick = () => {
  muted = !muted;
  if (master)
    master.gain.setTargetAtTime(muted ? 0 : 1, audio.currentTime, 0.015);
  $("#sound").textContent = muted ? "Sound off" : "Sound on";
  $("#sound").setAttribute("aria-pressed", String(!muted));
  if (!muted) chime(0);
};
function status() {
  const light = count / 10;
  document.body.style.setProperty("--night", String(0.83 - 0.72 * light));
  document.body.style.setProperty("--sun", String(light * 0.88));
  document.body.style.setProperty("--altitude", 39 - 22 * light + "%");
  $(".status").textContent =
    "Find the " + worlds[level][1] + " · " + count + " / 10";
  $("#progress").style.width = count * 10 + "%";
}
function tryOpenDoor() {
  if (count < 10)
    $(".status").textContent = 10 - count + " more to break the seal";
}
function collect(orb) {
  if (orb.disabled || count >= 10) return;
  orb.disabled = true;
  if (
    Element.prototype.animate &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    for (let i = 0; i < 8; i++) {
      const fleck = document.createElement("span");
      fleck.className = "fleck";
      fleck.style.left = orb.offsetLeft + 24 + "px";
      fleck.style.top = orb.offsetTop + 24 + "px";
      field.appendChild(fleck);
      const angle = (i * Math.PI) / 4;
      const ray = fleck.animate(
        [
          { transform: "translate(0,0)", opacity: 1 },
          {
            transform:
              "translate(" +
              Math.cos(angle) * 42 +
              "px," +
              (Math.sin(angle) * 42 - 12) +
              "px)",
            opacity: 0,
          },
        ],
        { duration: 700, easing: "ease-out" },
      );
      ray.onfinish = () => fleck.remove();
    }
  }
  chime(worlds[level][3][count++]);
  status();
  if (count === 10) {
    door.classList.add("open");
    if (!muted) {
      chime(0, 0.24, 0.52);
      chime(7, 0.42, 0.48);
      chime(12, 0.62, 0.5);
    }
    $(".message-text").textContent = worlds[level][4];
    $("#explore").textContent = worlds[level][5];
    setTimeout(() => finish.showModal(), level === 3 ? 2200 : 1100);
  }
}
function enter(n) {
  level = n;
  count = 0;
  finish.close();
  $("#again").hidden = true;
  door.classList.remove("open");
  document.body.dataset.place = worlds[n][2];
  $("h1").textContent = worlds[n][0];
  status();
  field.replaceChildren();
  // One light in each cell, with room around the edges for its drift.
  for (let i = 0; i < 10; i++) {
    const orb = document.createElement("button");
    orb.className = "orb";
    orb.setAttribute(
      "aria-label",
      ["Spirit orb", "Firefly", "Crystal spark", "Sun seed"][n] + " " + (i + 1),
    );
    orb.style.setProperty("--x", Math.random() * 0.68 + 0.16);
    orb.style.setProperty("--y", Math.random() * 0.64 + 0.18);
    orb.style.setProperty("--delay", -Math.random() * 6 + "s");
    orb.onclick = () => collect(orb);
    field.append(orb);
  }
  if (n) chime(-5, 0, 0.55);
  if (n < 3) {
    const img = new Image();
    img.src = worlds[n + 1][2] + ".webp";
  }
}
$("#explore").onclick = () => {
  if (level < 3) return enter(level + 1);
  finish.close();
  $(".status").textContent = "Tap the sky to play.";
  field.replaceChildren();
  $("#again").hidden = false;
  $("#again").focus();
};
field.onclick = (e) => {
  if (level === 3 && !$("#again").hidden && e.target === field) {
    chime(worlds[3][3][Math.min(9, Math.floor((e.clientX / innerWidth) * 10))]);
    const glint = document.createElement("span");
    glint.style.cssText =
      "position:fixed;pointer-events:none;font-size:36px;color:white;text-shadow:0 0 12px gold;left:" +
      e.clientX +
      "px;top:" +
      e.clientY +
      "px;transform:translate(-50%,-50%)";
    glint.textContent = "✧";
    field.append(glint);
    setTimeout(() => glint.remove(), 650);
  }
};
finish.oncancel = (e) => {
  e.preventDefault();
  enter(0);
};
$("#seal").onclick = $("#again").onclick = () => enter(0);
enter(0);
