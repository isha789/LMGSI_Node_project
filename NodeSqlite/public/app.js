const form = document.getElementById("artist-form");
const loadButton = document.getElementById("load-btn");
const artistOutput = document.getElementById("artist-output");


const artistNameInput = document.getElementById("artist-name");

form.addEventListener("submit", async (event) => {
  event.preventDefault();//per defecte recarregaria la pagina així que evitem això.

  const name = artistNameInput.value.trim();
  if (!name) return;

  const res = await fetch("/api/AddArtist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: name })
  });

  const message = await res.text();
  artistOutput.textContent = message;
  //if (res.ok) form.reset();
  if (res.ok) {
  form.reset();
loadArtistsToDropdown(); // update dropdown automatically
}
});

loadButton.addEventListener("click", async () => {

  let  text = "text a enviar en aquest cas la taula";
  text = "artists";
  // Fem una petició HTTP al servidor (Express)
  // fetch() envia una request al backend
  const res = await fetch("/api/artists", {
    // Tipus de petició
    // POST = enviem dades al servidor
    method: "POST",
    // Capçaleres HTTP
    // Indiquem que estem enviant dades en format JSON
    headers: {
      "Content-Type": "application/json"
    },

    // Cos de la petició (les dades que enviem)
    // Convertim l’objecte JS a text JSON
    body: JSON.stringify({ data: text })
  });

  // El servidor respon amb JSON
  const json = await res.json();
  // Mostrem el resultat a la textarea de sortida
  artistOutput.textContent = JSON.stringify(json.result, null, 2);

});
//
const albumArtistSelect = document.getElementById("album-artist");

async function loadArtistsToDropdown() {
  const res = await fetch("/api/artists", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: "artists" })
  });

  const json = await res.json();

  albumArtistSelect.innerHTML = "";

  json.result.forEach(artist => {
    const option = document.createElement("option");
    option.value = artist.id;
    option.textContent = artist.name;
    albumArtistSelect.appendChild(option);
  });
}


loadArtistsToDropdown();
//
const albumForm = document.getElementById("album-form");
const albumTitleInput = document.getElementById("album-title");

albumForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = albumTitleInput.value.trim();
  const artistId = albumArtistSelect.value;

  if (!title || !artistId) return;

  const res = await fetch("/api/AddAlbum", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      artist_id: artistId
    })
  });

  const message = await res.text();
  alert(message);

  if (res.ok) {
    albumForm.reset();
  }
});

const loadAlbumsBtn = document.getElementById("load-albums-btn");
const albumOutput = document.getElementById("album-output");

loadAlbumsBtn.addEventListener("click", async () => {
  const res = await fetch("/api/albums", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    }
  });

  const json = await res.json();
  albumOutput.textContent = JSON.stringify(json.result, null, 2);
});

const songForm = document.getElementById("song-form");
const songTitleInput = document.getElementById("song-title");
const songAlbumSelect = document.getElementById("song-album");
const loadSongsBtn = document.getElementById("load-songs-btn");
const songOutput = document.getElementById("song-output");

async function loadAlbumsToDropdown() {
  const res = await fetch("/api/albums", {
    method: "POST",
    headers: { "Content-Type": "application/json" }
  });

  const json = await res.json();

  songAlbumSelect.innerHTML = "";

  json.result.forEach(album => {
    const option = document.createElement("option");
    option.value = album.id;
    option.textContent = album.title;
    songAlbumSelect.appendChild(option);
  });
}

loadAlbumsToDropdown();

songForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = songTitleInput.value.trim();
  const albumId = songAlbumSelect.value;

  if (!title || !albumId) return;

  const res = await fetch("/api/AddSong", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      album_id: albumId
    })
  });

  const message = await res.text();
  alert(message);

  if (res.ok) {
    songForm.reset();
  }
});

loadSongsBtn.addEventListener("click", async () => {
  const res = await fetch("/api/songs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    }
  });

  const json = await res.json();
  songOutput.textContent = JSON.stringify(json.result, null, 2);
});

const deleteArtistIdInput = document.getElementById("delete-artist-id");
const deleteArtistBtn = document.getElementById("delete-artist-btn");
const deleteArtistOutput = document.getElementById("delete-artist-output");

deleteArtistBtn.addEventListener("click", async () => {
  const id = deleteArtistIdInput.value.trim();

  if (!id) return;

  const res = await fetch(`/api/artists/${id}`, {
    method: "DELETE"
  });

  const message = await res.text();
  deleteArtistOutput.textContent = message;
});

const updateArtistIdInput = document.getElementById("update-artist-id");
const updateArtistNameInput = document.getElementById("update-artist-name");
const updateArtistBtn = document.getElementById("update-artist-btn");
const updateArtistOutput = document.getElementById("update-artist-output");

updateArtistBtn.addEventListener("click", async () => {
  const id = updateArtistIdInput.value.trim();
  const name = updateArtistNameInput.value.trim();

  if (!id || !name) return;

  const res = await fetch(`/api/artists/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name })
  });

  const message = await res.text();
  updateArtistOutput.textContent = message;

  if (res.ok) {
    loadArtistsToDropdown();
  }
});

const deleteAlbumIdInput = document.getElementById("delete-album-id");
const deleteAlbumBtn = document.getElementById("delete-album-btn");
const deleteAlbumOutput = document.getElementById("delete-album-output");

deleteAlbumBtn.addEventListener("click", async () => {
  const id = deleteAlbumIdInput.value.trim();

  if (!id) return;

  const res = await fetch(`/api/albums/${id}`, {
    method: "DELETE"
  });

  const message = await res.text();
  deleteAlbumOutput.textContent = message;

  if (res.ok) {
    loadAlbumsToDropdown();
  }
});

const deleteSongIdInput = document.getElementById("delete-song-id");
const deleteSongBtn = document.getElementById("delete-song-btn");
const deleteSongOutput = document.getElementById("delete-song-output");

deleteSongBtn.addEventListener("click", async () => {
  const id = deleteSongIdInput.value.trim();

  if (!id) return;

  const res = await fetch(`/api/songs/${id}`, {
    method: "DELETE"
  });

  const message = await res.text();
  deleteSongOutput.textContent = message;
});