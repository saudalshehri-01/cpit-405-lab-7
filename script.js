const form = document.querySelector('#search-form');
const status = document.querySelector('#status');
const results = document.querySelector('#results');
const button = form.querySelector('button');

function checkResponse(response) {
  if (!response.ok) throw new Error('Unsplash returned HTTP ' + response.status + '.');
  return response;
}

function searchXHR(url, headers) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', url);
    request.setRequestHeader('Authorization', headers.Authorization);
    request.responseType = 'json';
    request.onload = () => {
      if (request.status === 200 && request.response) resolve(request.response);
      else reject(new Error('Unsplash returned HTTP ' + request.status + '.'));
    };
    request.onerror = () => reject(new Error('Could not reach Unsplash.'));
    request.send();
  });
}

function searchPromise(url, headers) {
  return fetch(url, { headers }).then(checkResponse).then(response => response.json());
}

async function searchAsync(url, headers) {
  const response = checkResponse(await fetch(url, { headers }));
  return await response.json();
}

function displayPhotos(photos) {
  for (const photo of photos) {
    const card = document.createElement('figure');
    const image = document.createElement('img');
    const caption = document.createElement('figcaption');
    const author = document.createElement('a');
    const source = document.createElement('a');
    const attribution = '?utm_source=cpit405_lab7&utm_medium=referral';

    image.src = photo.urls.small;
    image.alt = photo.alt_description || photo.description || 'Unsplash photo';
    image.loading = 'lazy';
    author.href = new URL(attribution, photo.user.links.html);
    author.textContent = photo.user.name;
    source.href = new URL(attribution, photo.links.html);
    source.textContent = 'Unsplash';
    caption.append('Photo by ', author, ' on ', source);
    card.append(image, caption);
    results.append(card);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const key = document.querySelector('#key').value.trim();
  const query = document.querySelector('#query').value.trim();
  if (!key || !query) return;
  const url = new URL('https://api.unsplash.com/search/photos');
  url.search = new URLSearchParams({ query, per_page: 12 });
  const headers = { Authorization: 'Client-ID ' + key };
  const methods = { xhr: searchXHR, promise: searchPromise, async: searchAsync };

  results.replaceChildren();
  status.textContent = 'Searching…';
  button.disabled = true;
  try {
    const data = await methods[document.querySelector('#method').value](url, headers);
    displayPhotos(data.results);
    status.textContent = data.results.length ? data.results.length + ' photos' : 'No photos found.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
