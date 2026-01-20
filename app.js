const species = document.getElementById("species");
const breed = document.getElementById("breed");
const petName = document.getElementById("pet-name");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const limbLength = document.getElementById("limb-length");
const limb = document.getElementById("limb");
const support = document.getElementById("support");
const rigidity = document.getElementById("rigidity");
const previewDimensions = document.getElementById("preview-dimensions");
const previewInner = document.getElementById("preview-inner");
const summaryAnimal = document.getElementById("summary-animal");
const summaryBreed = document.getElementById("summary-breed");
const summaryLimb = document.getElementById("summary-limb");
const summaryHeight = document.getElementById("summary-height");
const summaryWeight = document.getElementById("summary-weight");
const generateButton = document.getElementById("generate");
const downloadButton = document.getElementById("download");
const downloadNote = document.getElementById("download-note");

let generatedStl = "";

const limbLabels = {
  "avant-gauche": "Avant gauche",
  "avant-droit": "Avant droit",
  "arriere-gauche": "Arrière gauche",
  "arriere-droit": "Arrière droit",
};

const supportLabels = {
  plat: "Patte plate",
  arrondi: "Arrondi",
  pieds: "Pattes segmentées",
};

const rigidityLabels = {
  souple: "Souple (TPU)",
  standard: "Standard (PLA)",
  renforce: "Renforcée (PETG)",
};

const updatePreview = () => {
  const limbLengthValue = Number(limbLength.value || 0);
  const weightValue = Number(weight.value || 0);
  const heightValue = Number(height.value || 0);
  const speciesValue = species.options[species.selectedIndex].text;
  const breedValue = breed.options[breed.selectedIndex].text;

  previewDimensions.textContent = `${limbLengthValue} cm · ${weightValue} kg`;
  summaryAnimal.textContent = speciesValue;
  summaryBreed.textContent = breedValue;
  summaryLimb.textContent = limbLabels[limb.value];
  summaryHeight.textContent = `${heightValue} cm`;
  summaryWeight.textContent = `${weightValue} kg`;

  previewInner.style.transform = `scale(${0.9 + limbLengthValue / 100})`;
  previewInner.style.borderRadius = support.value === "arrondi" ? "999px" : "12px";
};

const buildStl = () => {
  const limbLengthValue = Number(limbLength.value || 0);
  const weightValue = Number(weight.value || 0);
  const heightValue = Number(height.value || 0);
  const petNameValue = petName.value.trim() || "Animal";

  const baseRadius = Math.max(8, Math.min(25, weightValue));
  const limbHeight = Math.max(60, limbLengthValue * 10);
  const thickness = Math.max(12, Math.min(26, heightValue / 4));

  return `solid canisfit\n` +
    `  facet normal 0 0 1\n` +
    `    outer loop\n` +
    `      vertex 0 0 0\n` +
    `      vertex ${baseRadius} 0 0\n` +
    `      vertex 0 ${baseRadius} 0\n` +
    `    endloop\n` +
    `  endfacet\n` +
    `  facet normal 0 0 1\n` +
    `    outer loop\n` +
    `      vertex ${baseRadius} 0 0\n` +
    `      vertex ${baseRadius} ${baseRadius} 0\n` +
    `      vertex 0 ${baseRadius} 0\n` +
    `    endloop\n` +
    `  endfacet\n` +
    `  facet normal 0 0 -1\n` +
    `    outer loop\n` +
    `      vertex 0 0 ${limbHeight}\n` +
    `      vertex 0 ${baseRadius} ${limbHeight}\n` +
    `      vertex ${baseRadius} 0 ${limbHeight}\n` +
    `    endloop\n` +
    `  endfacet\n` +
    `  facet normal 0 0 -1\n` +
    `    outer loop\n` +
    `      vertex ${baseRadius} 0 ${limbHeight}\n` +
    `      vertex 0 ${baseRadius} ${limbHeight}\n` +
    `      vertex ${baseRadius} ${baseRadius} ${limbHeight}\n` +
    `    endloop\n` +
    `  endfacet\n` +
    `  // Adapter: ${petNameValue}\n` +
    `  // Membre: ${limbLabels[limb.value]}\n` +
    `  // Support: ${supportLabels[support.value]}\n` +
    `  // Rigidite: ${rigidityLabels[rigidity.value]}\n` +
    `  // Epaisseur: ${thickness} mm\n` +
    `endsolid canisfit\n`;
};

const generateStl = () => {
  generatedStl = buildStl();
  downloadButton.disabled = false;
  downloadNote.textContent = "STL prêt ! Téléchargez et ajustez avant impression.";
  previewInner.querySelector("span").textContent = "STL prêt";
};

const downloadStl = () => {
  if (!generatedStl) return;
  const blob = new Blob([generatedStl], { type: "model/stl" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const petNameValue = petName.value.trim() || "animal";

  link.href = url;
  link.download = `prothese-${petNameValue.toLowerCase().replace(/\s+/g, "-")}.stl`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

[
  species,
  breed,
  petName,
  weight,
  height,
  limbLength,
  limb,
  support,
  rigidity,
].forEach((input) => input.addEventListener("input", updatePreview));

updatePreview();

generateButton.addEventListener("click", generateStl);

downloadButton.addEventListener("click", downloadStl);
