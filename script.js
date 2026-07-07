const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');

let currentSongIndex = 0;
let isPlaying = false;

// Your playlist (music files are in the "Songs" folder)
// NOTE: Filenames with spaces/symbols should be encoded.
const playlist = [
  {
    title: "Wavin' Flag (Coca-Cola Celebration Mix)",
    artist: "K'NAAN",
    src: encodeURI("./Songs/K'NAAN - Wavin' Flag (Coca-Cola Celebration Mix).mp3"),
    cover: "./Images/Knaan.png",
  },
  {
    title: "Don't Look Back in Anger",
    artist: "Oasis",
    // Your filename contains an encoding glitch (Donâ__t). Use it exactly as it exists on disk.
    src: "./Songs/Oasis - Donâ__t Look Back In Anger.mp3",
    cover: "./Images/Oasis.jpg",
  },

  // Coldplay
  { title: "Adventure Of A Lifetime", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Adventure Of A Lifetime (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Clocks", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Clocks (Official Video).mp3"), cover: "./Images/Coldplay.jpg", cover: "./Images/Coldplay.jpg", },
  { title: "feelslikeimfallinginlove", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - feelslikeimfallinginlove (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Fix You", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Fix You (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Higher Power", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Higher Power (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Hymn For The Weekend", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Hymn For The Weekend (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Paradise", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Paradise (Official Video).mp3"), cover: "./Images/Coldplay.jpg",cover: "./Images/Coldplay.jpg", },
  { title: "The Scientist", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - The Scientist (Official 4K Video).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Viva la Vida", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Viva la Vida (Lyrics).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "WE PRAY (TINI Version)", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - WE PRAY (TINI Version) (Official).mp3"), cover: "./Images/Coldplay.jpg", },
  { title: "Yellow", artist: "Coldplay", src: encodeURI("./Songs/Coldplay - Yellow (Official Video).mp3"), cover: "./Images/Coldplay.jpg", },

  // Shakira
  { title: "Waka Waka (This Time For Africa)", artist: "Shakira", src: encodeURI("./Songs/Shakira - Waka Waka (This Time For Africa) (Lyrics).mp3"), cover: "./Images/Shakira.jpg", },

  // The White Stripes
  { title: "'Seven Nation Army", artist: "The White Stripes", src: encodeURI("./Songs/The White Stripes - 'Seven Nation Army (Lyrics).mp3"), cover: "./Images/White Stripes.jpg", },

];

// Load song
const coverEl = document.getElementById('cover');

function loadSong(index) {
  const song = playlist[index];
  audio.src = song.src;
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
  progress.value = 0;

  if (song.cover && coverEl) {
    coverEl.src = song.cover;
  }
}

// Play/Pause
playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = '▶ Play';
  } else {
    audio.play();
    playBtn.textContent = '⏸ Pause';
  }
  isPlaying = !isPlaying;
});

// Next song
nextBtn.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex + 1) % playlist.length;
  loadSong(currentSongIndex);
  if (isPlaying) audio.play();
});

// Previous song
prevBtn.addEventListener('click', () => {
  currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentSongIndex);
  if (isPlaying) audio.play();
});

// Progress bar
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

progress.addEventListener('input', () => {
  const seekTime = (progress.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

// Load first song
loadSong(currentSongIndex);