// Select DOM elements
const sectionSelect = document.getElementById('section-select');
const titleInput = document.getElementById('section-title');
const textInput = document.getElementById('section-text');
const imageInput = document.getElementById('section-image');
const backgroundInput = document.getElementById('background-image');
const saveBtn = document.getElementById('save-btn');
const preview = document.getElementById('preview');

// Section data
const sections = {
  land: { title: "Land", text: "Explore nature on land.", img: "assets/placeholder/land.jpg" },
  sea: { title: "Sea", text: "Discover life under the sea.", img: "assets/placeholder/sea.jpg" },
  air: { title: "Air", text: "Experience the skies.", img: "assets/placeholder/air.jpg" }
};

let backgroundImg = ""; // background image for live preview

// Render live preview
function renderPreview() {
  preview.style.backgroundImage = backgroundImg ? `url(${backgroundImg})` : "none";
  preview.style.backgroundSize = "cover";
  preview.style.backgroundPosition = "center";
  preview.style.backgroundRepeat = "no-repeat";

  preview.innerHTML = "<h2>Live Preview</h2>";
  const homepageDiv = document.createElement('div');
  homepageDiv.id = "homepage-preview";

  for (let key in sections) {
    const sec = sections[key];
    const div = document.createElement('div');
    div.classList.add('section');
    div.innerHTML = `
      <h2>${sec.title}</h2>
      <img src="${sec.img}" alt="${sec.title}">
      <p>${sec.text}</p>
    `;
    homepageDiv.appendChild(div);
  }

  preview.appendChild(homepageDiv);
}

// Update inputs when changing section
function updateInputs() {
  const sec = sections[sectionSelect.value];
  titleInput.value = sec.title;
  textInput.value = sec.text;
}

// Handle section image upload
imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file && file.size <= 5 * 1024 * 1024) {
    const reader = new FileReader();
    reader.onload = () => {
      sections[sectionSelect.value].img = reader.result;
      renderPreview();
    };
    reader.readAsDataURL(file);
  } else {
    alert("File too large or invalid.");
  }
});

// Handle background image upload
backgroundInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file && file.size <= 5 * 1024 * 1024) {
    const reader = new FileReader();
    reader.onload = () => {
      backgroundImg = reader.result;
      renderPreview();
    };
    reader.readAsDataURL(file);
  } else {
    alert("File too large or invalid.");
  }
});

// Save section text/title
saveBtn.addEventListener('click', () => {
  const sec = sections[sectionSelect.value];
  sec.title = titleInput.value;
  sec.text = textInput.value;
  renderPreview();
  alert("Changes saved (temporarily for demo)!");
});

// Change section
sectionSelect.addEventListener('change', updateInputs);

// Initialize
updateInputs();
renderPreview();
