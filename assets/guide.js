"use strict";

const shots = [
  [
    "East along the path",
    "Follow the first fork on the left. Thin branches reach farther into the crown in v06. Only their endpoints correspond to laser returns."
  ],
  [
    "At the junction",
    "The nearby trunk now connects to the canopy through several forks. The angular gap at its base marks missing ground support."
  ],
  [
    "Across the walk",
    "Compare the crown to the left of the curved building. Almost all the change on the curved wall comes from the presentation lighting."
  ],
  [
    "West along the path",
    "Use the paving as a fixed reference while comparing the silhouettes and shadow colours. The apparent light direction is a studio choice."
  ],
  [
    "Courtyard edge",
    "Look for the horizontal changes on the shaded wall. Distant crowns still float where a connection could not be justified."
  ],
  [
    "Horizontal bands",
    "Bands on the wall behind the tree reflect local changes in surface depth and colour. Their architectural function remains unknown."
  ],
  [
    "The curved wall",
    "The curved façade had too few consistent returns for the relief adjustment. The wall stays soft behind an illustrative tree shadow."
  ],
  [
    "The end wall",
    "Follow the left-hand branches against the bright sky. Sparse observations leave the end wall largely plain."
  ],
  [
    "Along the façade",
    "Compare the branches to the right of the wall. The vertical break on the left marks a gap in wall coverage."
  ]
];
const overview = [
  ["surfaces", "Survey surfaces", "One camera, two scenes",
    "The left side shows terrain, roofs and supported wall triangles. The right adds inferred surfaces, vegetation and studio light. Dark gaps mark areas with missing surface support."],
  ["structure", "Surface classes", "Where does the survey end?",
    "Orange panels bridge gaps in the building mesh. They account for 41.54% of its total surface area across the reconstruction. The denominator includes roofs. The percentage describes the generated mesh alone."]
];
const el = id => document.getElementById(id);
const slider = el("split");
const camera = el("view");
const modes = [0, 1, 2].map(i => el("mode" + i));
let mode = 0;

function refresh() {
  const pos = Number(slider.value);
  el("frame").style.setProperty("--pos", pos + "%");
  el("frame").classList.toggle("static", pos === 0 || pos === 100);
  slider.setAttribute("aria-valuetext", pos + "% " + el("llabel").textContent + ", " + (100 - pos) + "% " + el("rlabel").textContent);
}

function show() {
  const walking = mode === 2;
  modes.forEach((b, i) => b.setAttribute("aria-pressed", String(mode === i)));
  el("walk").hidden = !walking;
  el("legend").hidden = mode !== 1;
  el("hint").hidden = walking;
  const shot = shots[camera.selectedIndex];
  const id = "-walk-0" + camera.value;
  const [file, label, title, caption] = walking
    ? ["v05" + id, "v05", ...shot] : overview[mode];
  const right = walking ? "v06" : "Presentation";
  el("llabel").textContent = label;
  el("rlabel").textContent = right;
  el("heading").textContent = title;
  el("caption").textContent = caption;
  el("old").src = "assets/views/" + file + ".png";
  el("new").src = "assets/views/" + (walking ? "v06" + id : "campus") + ".png";
  el("old").alt = title + " — " + label;
  el("new").alt = title + " — " + right;
  refresh();
}
function move(delta) {
  camera.selectedIndex = (camera.selectedIndex + shots.length + delta) % shots.length;
  show();
}
el("next").onclick = () => move(1);
el("prev").onclick = () => move(-1);
camera.onchange = show;
slider.oninput = refresh;
modes.forEach((button, i) => button.onclick = () => {
  mode = i;
  slider.value = mode === 1 ? 66 : 44;
  show();
});
document.querySelectorAll("[data-stop]").forEach(b => b.onclick = () => {
  slider.value = b.dataset.stop;
  refresh();
});
show();
