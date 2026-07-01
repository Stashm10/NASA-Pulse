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

async function fetchAPOD() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`, {
      signal: controller.signal,
    });
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

function renderAPOD(data) {
  const mediaHTML = buildMediaHTML(data.url, data.title, data.media_type);
  document.querySelector('#app').innerHTML = `
    <article class="apod-card">
      <h1 class="apod-title">${data.title}</h1>
      ${mediaHTML}
      <p class="apod-explanation">${data.explanation}</p>
    </article>
  `;
}

async function loadAPOD() {
  try {
    renderAPOD(await fetchAPOD());
  } catch {
    await new Promise(resolve => setTimeout(resolve, 2000));
    try {
      renderAPOD(await fetchAPOD());
    } catch {
      document.querySelector('#app').innerHTML =
        '<p class="error">NASA\'s servers are slow to respond right now — please try refreshing in a moment.</p>';
    }
  }
}

loadAPOD();
