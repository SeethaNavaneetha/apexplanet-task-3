// Task 3 - Fetch data from public APIs

const qs = (sel) => document.querySelector(sel);

async function fetchWithTimeout(resource, options = {}) {
  const { timeout = 12000, ...rest } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, { ...rest, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(id);
  }
}

function setLoading(button, isLoading) {
  button.disabled = isLoading;
  button.textContent = isLoading ? "Loading..." : button.dataset.label;
}

async function loadJoke() {
  const btn = qs('#joke-btn');
  const text = qs('#joke-text');
  const err = qs('#joke-error');

  err.textContent = "";
  setLoading(btn, true);
  try {
    const res = await fetchWithTimeout('https://icanhazdadjoke.com/', {
      headers: { 'Accept': 'application/json', 'User-Agent': 'Task3 Demo' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    text.textContent = data.joke || "No joke found.";
  } catch (e) {
    console.error(e);
    err.textContent = "Failed to load joke.";
  } finally {
    setLoading(btn, false);
  }
}

async function loadCatFact() {
  const btn = qs('#cat-btn');
  const text = qs('#cat-text');
  const err = qs('#cat-error');

  err.textContent = "";
  setLoading(btn, true);
  try {
    // Use AllOrigins proxy to bypass CORS issues
    const res = await fetchWithTimeout(
      'https://api.allorigins.win/get?url=' + encodeURIComponent('https://catfact.ninja/fact')
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const wrapped = await res.json();
    const data = JSON.parse(wrapped.contents);
    text.textContent = data.fact || "No fact found.";
  } catch (e) {
    console.error(e);
    err.textContent = "Failed to load cat fact.";
  } finally {
    setLoading(btn, false);
  }
}

async function loadDogImage() {
  const btn = qs('#dog-btn');
  const img = qs('#dog-img');
  const err = qs('#dog-error');

  err.textContent = "";
  setLoading(btn, true);
  img.src = "";
  img.alt = "Loading...";
  try {
    const res = await fetchWithTimeout('https://dog.ceo/api/breeds/image/random');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    img.src = data.message;
    img.alt = "A random dog";
  } catch (e) {
    console.error(e);
    err.textContent = "Failed to load dog image.";
  } finally {
    setLoading(btn, false);
  }
}

function wireEvents() {
  const jokeBtn = qs('#joke-btn');
  const catBtn = qs('#cat-btn');
  const dogBtn = qs('#dog-btn');

  jokeBtn.dataset.label = "Get Joke";
  catBtn.dataset.label = "Get Cat Fact";
  dogBtn.dataset.label = "Get Dog Image";

  jokeBtn.addEventListener('click', loadJoke);
  catBtn.addEventListener('click', loadCatFact);
  dogBtn.addEventListener('click', loadDogImage);

  // Load default content
  loadJoke();
  loadCatFact();
  loadDogImage();
}

document.addEventListener('DOMContentLoaded', wireEvents);
