const API_KEY = import.meta.env.VITE_NASA_API_KEY;

document.querySelector('#app').innerHTML = '<p class="loading">Loading today\'s astronomy picture…</p>';

function buildMediaHTML(url, title, mediaType) {
  if (mediaType === 'image') {
    return `<img src="${url}" alt="${title}" class="apod-media" />`;
  }
  if (url.includes('youtube')) {
    return `<iframe
      class="apod-media"
      src="${url}"
      title="${title}"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>`;
  }
  return `<video class="apod-media" src="${url}" controls></video>`;
}

async function loadAPOD() {
  try {
    const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`);
    const data = await response.json();

    const mediaHTML = buildMediaHTML(data.url, data.title, data.media_type);

    document.querySelector('#app').innerHTML = `
      <article class="apod-card">
        <h1 class="apod-title">${data.title}</h1>
        ${mediaHTML}
        <p class="apod-explanation">${data.explanation}</p>
      </article>
    `;
  } catch {
    document.querySelector('#app').innerHTML =
      '<p class="error">Could not load today\'s astronomy picture. Please check your connection and try again.</p>';
  }
}

loadAPOD();
