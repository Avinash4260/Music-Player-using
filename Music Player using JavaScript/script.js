const audio = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentTimeEl = document.getElementById('currentTime');
const durationTimeEl = document.getElementById('durationTime');
const progressBar = document.getElementById('progressBar');
const progressFilled = document.getElementById('progressFilled');
const volumeControl = document.getElementById('volumeControl');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const playlistEl = document.getElementById('playlist');
const autoplayToggle = document.getElementById('autoplayToggle');

const songs = [
  {
    title: 'Daybreak Dream',
    artist: 'Nova Sound',
    src: 'https://www.w3schools.com/html/horse.mp3',
    duration: '1:05',
  },
  {
    title: 'Summer Glow',
    artist: 'Ari Pace',
    src: 'https://file-examples.com/storage/fe5ed7951b17d6ebbd0050a/2017/11/file_example_MP3_700KB.mp3',
    duration: '0:30',
  },
  {
    title: 'Midnight Pulse',
    artist: 'Skyline',
    src: 'https://file-examples.com/storage/fe5ed7951b17d6ebbd0050a/2017/11/file_example_MP3_1MG.mp3',
    duration: '0:57',
  },
];

let currentIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

function loadTrack(index) {
  const track = songs[index];
  if (!track) return;
  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  updateActivePlaylistItem();
}

function updateActivePlaylistItem() {
  const items = playlistEl.querySelectorAll('li');
  items.forEach((item, idx) => {
    item.classList.toggle('active', idx === currentIndex);
  });
}

function playTrack() {
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = '⏸';
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = '▶';
}

function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function nextTrack() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadTrack(currentIndex);
  if (isPlaying || autoplayToggle.checked) {
    playTrack();
  }
}

function prevTrack() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadTrack(currentIndex);
  if (isPlaying) {
    playTrack();
  }
}

function updateProgress() {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressFilled.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
}

function setProgress(event) {
  const bounds = progressBar.getBoundingClientRect();
  const clickX = event.clientX - bounds.left;
  const width = bounds.width;
  if (audio.duration) {
    audio.currentTime = (clickX / width) * audio.duration;
  }
}

function buildPlaylist() {
  songs.forEach((song, index) => {
    const item = document.createElement('li');
    item.innerHTML = `<span>${song.title} - ${song.artist}</span><span>${song.duration}</span>`;
    item.addEventListener('click', () => {
      currentIndex = index;
      loadTrack(currentIndex);
      playTrack();
    });
    playlistEl.appendChild(item);
  });
}

playPauseBtn.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', () => {
  durationTimeEl.textContent = formatTime(audio.duration);
});
audio.addEventListener('ended', () => {
  if (autoplayToggle.checked) {
    nextTrack();
  } else {
    pauseTrack();
  }
});
progressBar.addEventListener('click', setProgress);
volumeControl.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

buildPlaylist();
loadTrack(currentIndex);
audio.volume = parseFloat(volumeControl.value);
