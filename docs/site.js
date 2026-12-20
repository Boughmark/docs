const views = {
  archive: [
    "Start with a photograph, then open a profile to see who was there.",
    "Orchard family overview with a wedding portrait and a directory of relatives",
  ],
  tree: [
    "Follow the branches around Eli and select a relative to change the focus.",
    "Family tree centered on Eli Orchard, showing five generations",
  ],
  photos: [
    "Search for a person or find photographs that still need names.",
    "The Orchard photo collection with tagged portraits and a picnic",
  ],
  research: [
    "Trace an event to its source and compare earlier versions of a record.",
    "Orchard birth and marriage records with dates, places and citations",
  ],
};
const screenImage = document.querySelector("#screen");
document.querySelectorAll("[data-view]").forEach(
  (button) =>
    (button.onclick = () => {
      const view = button.dataset.view;
      document
        .querySelectorAll("[data-view]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelector(".caption").textContent = views[view][0];
      screenImage.alt = views[view][1];
      document.querySelector("#full").href = screenImage.src = view + ".jpg";
    }),
);
const copy = document.querySelector("#copy");
copy.onclick = async () => {
  const code = document.querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = "Copied ✓";
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(code);
    copy.textContent = "Selected for copying";
  }
  setTimeout(() => (copy.textContent = "Copy commands"), 2200);
};
