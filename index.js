let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const songTable = document.getElementById("songTable");
const searchInput = document.getElementById("search");

function renderSongs(data = songs) {
   songTable.innerHTML = "";
   data.forEach(function (song) {
      const row = `
            <tr>
                <td>${song.id}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sua</button>
                    <button onclick="deleteSong(${song.id})">Xoa</button>
                </td>
            </tr>
        `;
      songTable.innerHTML += row;
   });
}

function handleSubmit() {
   const title = titleInput.value.trim();
   const artist = artistInput.value.trim();

   if (!title || !artist) {
      alert("Khong duoc de trong");
      return;
   }

   if (editId === null) {
      let newId = 1;
      if (songs.length > 0) {
         const lastSong = songs[songs.length - 1];
         newId = lastSong.id + 1;
      }

      const newSong = {
         id: newId,
         title: title,
         artist: artist
      };
      songs.push(newSong);
   } else {
      const song = songs.find(function (s) {
         return s.id === editId;
      });

      if (song) {
         song.title = title;
         song.artist = artist;
      }

      editId = null;
      submitBtn.innerText = "Them";
      formTitle.innerText = "Them bai hat";
   }

   save();
   reset();
}

function editSong(id) {
   const song = songs.find(function (s) {
      return s.id === id;
   });

   if (song) {
      titleInput.value = song.title;
      artistInput.value = song.artist;
      editId = id;
      submitBtn.innerText = "Cap nhat";
      formTitle.innerText = "Sua bai hat";
   }
}

function deleteSong(id) {
   if (confirm("Ban co chac chan xoa?")) {
      songs = songs.filter(function (song) {
         return song.id !== id;
      });
      save();
   }
}

function searchSong() {
   const keyword = searchInput.value.toLowerCase();
   const filtered = songs.filter(function (song) {
      return song.title.toLowerCase().includes(keyword);
   });
   renderSongs(filtered);
}

function save() {
   localStorage.setItem("songs", JSON.stringify(songs));
   renderSongs();
}

function reset() {
   titleInput.value = "";
   artistInput.value = "";
}

renderSongs();