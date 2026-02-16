const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const container = document.getElementById("detail-container");
const state = document.getElementById("state");

function formatDate(value) {
  if (!value) return "N/A";
  const d = new Date(value);
  return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString();
}

async function fetchDetail() {
  if (!id) {
    state.innerText = "No anime ID provided";
    return;
  }

  state.innerText = "Loading...";

  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();
    const anime = result.data;

    if (!anime) {
      state.innerText = "Anime not found";
      return;
    }

    document.title = anime.title;

    state.innerText = "";

    container.innerHTML = `
      <h1 class="detail-title">${anime.title}</h1>

      <div class="detail-layout">
        <div class="detail-image">
          <img src="${anime.images.jpg.large_image_url}" alt="${anime.title}">

          <div class="detail-dates">
            <p><strong>Started:</strong> ${formatDate(anime.aired?.from)}</p>
            <p><strong>Ended:</strong> ${formatDate(anime.aired?.to)}</p>
          </div>
        </div>

        <div class="detail-info">
          <p class="detail-synopsis">${anime.synopsis || "No synopsis available."}</p>
        </div>
      </div>
    `;
  } catch (error) {
    state.innerText = "Error loading anime";
    console.error(error);
  }
}

fetchDetail();
