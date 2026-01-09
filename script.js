const navList = document.getElementById("nav-list");
const cardContainer = document.getElementById("card-container");
const sectionTitle = document.getElementById("section-title");
const progress = document.getElementById("progress");
const search = document.getElementById("search");
const themeToggle = document.getElementById("themeToggle");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeModal = document.getElementById("closeModal");

let activeSection = 0;

function renderNav() {
  navList.innerHTML = "";
  journeyData.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerText = item.section;
    if (i === activeSection) li.classList.add("active");
    li.onclick = () => {
      activeSection = i;
      renderNav();
      renderCards();
    };
    navList.appendChild(li);
  });
}

function renderCards() {
  cardContainer.innerHTML = "";
  sectionTitle.innerText = journeyData[activeSection].section;
  const cards = journeyData[activeSection].cards;

  cards.forEach((cardData, i) => {
    if (
      !cardData.title.toLowerCase().includes(search.value.toLowerCase())
    ) return;

    const card = document.createElement("div");
    card.className = "card";

    const header = document.createElement("div");
    header.className = "card-header";
    header.innerText = cardData.title;

    const content = document.createElement("div");
    content.className = "card-content";
    content.innerText = cardData.content;

    header.onclick = () => {
      document
        .querySelectorAll(".card")
        .forEach(c => c.classList.remove("active"));

      card.classList.add("active");
      progress.style.width = ((i + 1) / cards.length) * 100 + "%";

      modal.style.display = "block";
      modalTitle.innerText = cardData.title;
      modalText.innerText = cardData.content;
    };

    card.append(header, content);
    cardContainer.appendChild(card);
  });
}

search.oninput = renderCards;

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
};

closeModal.onclick = () => {
  modal.style.display = "none";
};

renderNav();
renderCards();
