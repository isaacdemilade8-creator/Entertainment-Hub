const currentUser = localStorage.getItem("loggedInUser");

if (window.location.pathname.includes("index.html")) {
  if (!localStorage.getItem("loggedInUser")) {
    window.location.href = "login.html";
  }
}


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    window.location.href = "login.html";
  });
}

function createPlaylist() {
  const name = document.getElementById("playlistName").value.trim();
  if (!name) return alert("Enter playlist name");

  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};

  if (!playlists[currentUser]) playlists[currentUser] = [];

  if (playlists[currentUser].some(p => p.name === name)) {
    return alert("Playlist already exists!");
  }

  playlists[currentUser].push({ name, songs: [] });

  localStorage.setItem("playlists", JSON.stringify(playlists));
  document.getElementById("playlistName").value = "";

  loadPlaylists();
}

function loadPlaylists() {
  const container = document.getElementById("playlistContainer");
  if (!container) return;

  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  let userPlaylists = playlists[currentUser] || [];

  container.innerHTML = "";

  userPlaylists.forEach((playlist, index) => {
    container.innerHTML += `
      <div class="playlist-card">
        <h4>${playlist.name}</h4>
        <button onclick="openPlaylist(${index})">Open</button>
        <button onclick="deletePlaylist(${index})" style="background:red;">Delete</button>
      </div>
    `;
  });
}

loadPlaylists();

function deletePlaylist(index) {
  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  playlists[currentUser].splice(index, 1);
  localStorage.setItem("playlists", JSON.stringify(playlists));
  loadPlaylists();
}

let currentPlaylistIndex = localStorage.getItem("currentPlaylistIndex");

function openPlaylist(index) {
  localStorage.setItem("currentPlaylistIndex", index);
  window.location.href = "playlist-view.html";
}

function loadPlaylistView() {
  if (!document.getElementById("playlistTitle")) return;

  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  let playlist = playlists[currentUser][currentPlaylistIndex];

  document.getElementById("playlistTitle").textContent = playlist.name;

  loadSongs();
}

window.onload = loadPlaylistView;

function addSong() {
  let url = document.getElementById("songUrl").value.trim();
  if (!url) return alert("Enter song URL");

  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  playlists[currentUser][currentPlaylistIndex].songs.push(url);

  localStorage.setItem("playlists", JSON.stringify(playlists));
  document.getElementById("songUrl").value = "";

  loadSongs();
}

function loadSongs() {
  const container = document.getElementById("songContainer");
  if (!container) return;

  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  let songs = playlists[currentUser][currentPlaylistIndex].songs;

  container.innerHTML = "";

  songs.forEach((song, index) => {
    container.innerHTML += `
      <div class="song-card">
        <p>${song}</p>
        <button onclick="removeSong(${index})" style="background:red;">Remove</button>
      </div>
    `;
  });
}

function removeSong(songIndex) {
  let playlists = JSON.parse(localStorage.getItem("playlists")) || {};
  playlists[currentUser][currentPlaylistIndex].songs.splice(songIndex, 1);
  localStorage.setItem("playlists", JSON.stringify(playlists));
  loadSongs();
}