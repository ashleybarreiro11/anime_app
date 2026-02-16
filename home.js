const container = document.getElementById("anime-container");
const state = document.getElementById("state");

async function fetchAnimes() {
  state.innerText = "Loading...";

  try {
    const response = await fetch("https://api.jikan.moe/v4/anime?q=naruto");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    if (!result.data.length) {
      state.innerText = "No results found";
      return;
    }

    state.innerText = "";
    container.innerHTML = "";

    result.data.forEach((anime) => {
      const card = document.createElement("div");
      card.className = "card";

      const synopsis = anime.synopsis
        ? anime.synopsis.slice(0, 130) + "..."
        : "No synopsis available";

      card.innerHTML = `
        <h3>${anime.title}</h3>
        <img src="${anime.images.jpg.large_image_url}" alt="${anime.title}"/>
        <p>${synopsis}</p>
        <button onclick="goToDetail(${anime.mal_id})">More Info</button>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    state.innerText = "Error loading data";
    console.error(error);
  }
}

function goToDetail(id) {
  window.location.href = `detail.html?id=${id}`;
}

fetchAnimes();
