/* =========================
   🎧 ELEMENTS
========================= */
const track_art = document.querySelector('.track-art');
const track_name = document.querySelector('.track-name');
const track_artist = document.querySelector('.track-artist');
const playlist = document.getElementById('playlist');
const waveform = document.getElementById('waveform');
const bunny = document.querySelector('.bunny');

const seek_slider = document.querySelector('.seek_slider');
const volume_slider = document.querySelector('.volume_slider');
const current_time = document.querySelector('.current-time');
const total_duration = document.querySelector('.total-duration');

const playBtn = document.querySelector('.playpause-track');
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const popup = document.getElementById("love-popup");
const popupText = document.getElementById("love-text");

const heartsContainer = document.getElementById("hearts-container");

/* =========================
   🎵 AUDIO
========================= */
let curr_track = new Audio();
curr_track.addEventListener("timeupdate", updateProgress);
curr_track.addEventListener("ended", nextTrack);

/* =========================
   ⚙️ STATE
========================= */
let track_index = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let heartInterval = null;
let messageTimeout;

/* =========================
   🎵 EDIT SONGS HERE
   👉 CHANGE SONG / IMAGE HERE
========================= */
const music_list = [
    {
        img: 'her_way.jpg',
        name: 'Her Way',
        artist: 'PartyNextDoor',
        music: 'Her Way.mp3',
        message: "You’re my favorite vibe, always ❤️"
    },
    {
        img: 'hide_&_seek.png',
        name: 'Hide & Seek',
        artist: 'Stormzy',
        music: 'Hide Seek.mp3',
        message: "Even when we hide, my heart still finds you ❤️"
    },
    {
        img: 'Declan-Rice.jpg',
        name: 'Declan Rice',
        artist: 'Odumodublvck',
        music: 'Declan Rice.mp3',
        message: "You give me strength like no one else 💪❤️"
    },
    {
        img: 'Obapluto.jpg',
        name: 'Obapluto',
        artist: 'Shallipopi',
        music: 'Obapluto.mp3',
        message: "You’re my star, always shining for me ✨❤️"
    },
    {
        img: 'Wotowoto.png',
        name: 'Wotowoto',
        artist: 'Odumodublvck',
        music: 'Woto Woto Seasoning.mp3',
        message: "Life’s sweeter with you in it ❤️"
    },
    {
        img: 'trumpet.jpg',
        name: 'Trumpet',
        artist: 'Seyi Vbez',
        music: 'Trumpet.mp3',
        message: "My heart plays your tune every day 🎺❤️"
    },
    {
        img: 'sure_thing.jpg',
        name: 'Sure Thing',
        artist: 'Miguel',
        music: 'Sure Thing.mp3',
        message: "With you, I’m always sure ❤️"
    },
    {
        img: 'American_Teen.jpg',
        name: 'Location',
        artist: 'Khalid',
        music: 'Location.mp3',
        message: "Every moment with you feels like magic ❤️"
    },
    {
        img: 'American_Teen.jpg',
        name: 'A S L S',
        artist: 'Khalid',
        music: 'Another Sad Love Song.mp3',
        message: "Even sad songs feel better with you ❤️"
    },
    {
        img: 'American_Teen.jpg',
        name: 'Bad Luck',
        artist: 'Khalid',
        music: 'Bad Luck.mp3',
        message: "You turned my bad luck into love ❤️"
    },
    {
        img: 'What_Was_I_Made_For.jpg',
        name: 'What Was I Made For',
        artist: 'Billie Eilish',
        music: 'What Was I Made For.mp3',
        message: "I think I was made to love you ❤️"
    },
    {
        img: 'Chun-Li.jpg',
        name: 'Chun-Li',
        artist: 'Nicki Minaj',
        music: 'Chun-Li.mp3',
        message: "Strong, bold, and still my baby ❤️"
    },
    {
        img: 'Raindance.jpg',
        name: 'Raindance',
        artist: 'Dave ft Tems',
        music: 'Raindance.mp3',
        message: "This song reminds me of us... always ❤️"
    },
    {
        img: 'Proud_of_me.jpg',
        name: 'Proud of Me',
        artist: 'Fridayy ft Meek Mill',
        music: 'Proud of Me.mp3',
        message: "I’m proud to have you in my life ❤️"
    },
    {
        img: 'Stallin.jpg',
        name: 'Stallin',
        artist: 'Fridayy',
        music: 'Stallin.mp3',
        message: "No matter what, I’m here for you ❤️"
    },
    {
        img: 'February-23.jpg',
        name: 'February-23',
        artist: 'Fridayy',
        music: 'February-23.mp3',
        message: "Every date with you is unforgettable ❤️"
    },
    {
        img: 'Wait_For_U.jpg',
        name: 'Wait For U',
        artist: 'Future ft Drake & Tems',
        music: 'Wait For U.mp3',
        message: "I’d wait forever just for you ❤️"
    },
    {
        img: 'How_I_Met_My_Ex.jpg',
        name: 'How I Met My Ex',
        artist: 'Dave',
        music: 'How I Met My Ex.mp3',
        message: "Glad my story led me to you ❤️"
    },
    {
        img: 'Chihiro_cover.jpg',
        name: 'Chihiro',
        artist: 'Jonah Harmon',
        music: 'Chihiro_cover.mp3',
        message: "You feel like a beautiful dream ❤️"
    },
    {
        img: 'No.jpg',
        name: 'No',
        artist: 'Mavo',
        music: 'No.mp3',
        message: "There’s no one else but you ❤️"
    },
    {
        img: 'Shooting-star.jpg',
        name: 'Shooting Star',
        artist: 'Mavo',
        music: 'Shooting-Star.mp3',
        message: "You’re my wish that came true ⭐❤️"
    },
    {
        img: 'Mukulu.jpg',
        name: 'Mukulu',
        artist: 'Olamide ft Rema',
        music: 'Mukulu.mp3',
        message: "You light up my world ❤️"
    },
    {
        img: 'Calm_down.jpg',
        name: 'Calm Down',
        artist: 'Rema',
        music: 'Calm down.mp3',
        message: "You calm my heart like no one else ❤️"
    },
    {
        img: 'like_dat.jpg',
        name: 'Like That',
        artist: 'Rexxie ft Victony',
        music: 'Like That.mp3',
        message: "I like you just like that ❤️"
    },
    {
        img: 'Smoothe_Operator.jpg',
        name: 'Smoothe Operator',
        artist: 'Sade',
        music: 'Smoothe Operator.mp3',
        message: "Smooth love, just you and me ❤️"
    },
    {
        img: 'Hands_To_Myself.jpg',
        name: 'Hands To Myself',
        artist: 'Selena Gomez',
        music: 'Hands To Myself.mp3',
        message: "Can’t keep my love away from you ❤️"
    },
    {
        img: 'Karma.jpg',
        name: 'Karma',
        artist: 'Seyi Vibez',
        music: 'Karma.mp3',
        message: "Meeting you was my best karma ❤️"
    },
    {
        img: 'Damages.jpg',
        name: 'Damages',
        artist: 'Tems',
        music: 'Damages.mp3',
        message: "Even your flaws are perfect to me ❤️"
    },
    {
        img: 'jogodo.jpg',
        name: 'Jogodo',
        artist: 'Wizkid & Asake',
        music: 'Jogodo.mp3',
        message: "You make my heart dance ❤️"
    }
];

/* =========================
   🎵 LOAD TRACK
========================= */
function loadTrack(index) {
    curr_track.src = music_list[index].music;

    track_art.style.backgroundImage = `url(${music_list[index].img})`;
    track_name.textContent = music_list[index].name;
    track_artist.textContent = music_list[index].artist;

    // 🎨 BLUR BACKGROUND
    document.body.style.background = `
        linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)),
        url(${music_list[index].img}) center/cover no-repeat
    `;

    generateWaveform();
}

/* =========================
   ▶️ PLAY / PAUSE
========================= */
function playpauseTrack() {
    isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
    curr_track.play();
    isPlaying = true;

    playBtn.innerHTML = `<i class="fa fa-pause"></i>`;

    startHearts();
    showLovePopupDelayed();
}

function pauseTrack() {
    curr_track.pause();
    isPlaying = false;

    playBtn.innerHTML = `<i class="fa fa-play"></i>`;

    stopHearts();
}

/* =========================
   ⏭️ NEXT / PREV
========================= */
function nextTrack() {
    if (isShuffle) {
        track_index = Math.floor(Math.random() * music_list.length);
    } else {
        track_index++;

        if (track_index >= music_list.length) {
            track_index = isRepeat ? 0 : music_list.length - 1;
        }
    }

    loadTrack(track_index);
    playTrack();
}

function prevTrack() {
    track_index--;

    if (track_index < 0) {
        track_index = isRepeat ? music_list.length - 1 : 0;
    }

    loadTrack(track_index);
    playTrack();
}

/* =========================
   🔀 SHUFFLE / 🔁 REPEAT
========================= */
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active", isRepeat);
}

/* =========================
   📊 PROGRESS + BUNNY
========================= */
function updateProgress() {
    if (!isNaN(curr_track.duration)) {

        let progress = (curr_track.currentTime / curr_track.duration) * 100;

        seek_slider.value = progress;

        // 🐰 stay inside waveform
        bunny.style.left = Math.min(progress, 95) + "%";

        // TIME
        let curM = Math.floor(curr_track.currentTime / 60);
        let curS = Math.floor(curr_track.currentTime % 60);

        let durM = Math.floor(curr_track.duration / 60);
        let durS = Math.floor(curr_track.duration % 60);

        current_time.textContent = `${curM}:${curS < 10 ? "0" + curS : curS}`;
        total_duration.textContent = `${durM}:${durS < 10 ? "0" + durS : durS}`;
    }
}

/* SEEK */
seek_slider.addEventListener("input", () => {
    let seekTo = curr_track.duration * (seek_slider.value / 100);
    curr_track.currentTime = seekTo;
});

/* VOLUME */
volume_slider.addEventListener("input", () => {
    curr_track.volume = volume_slider.value / 100;
});

/* =========================
   🌊 WAVEFORM
========================= */
function generateWaveform() {
    waveform.innerHTML = "";

    for (let i = 0; i < 50; i++) {
        let bar = document.createElement("div");
        bar.classList.add("bar");

        bar.style.height = (Math.random() * 60 + 10) + "px";

        waveform.appendChild(bar);
    }
}

/* =========================
   💖 HEARTS
========================= */
function createHeart() {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}

function startHearts() {
    if (heartInterval) return;
    heartInterval = setInterval(createHeart, 300);
}

function stopHearts() {
    clearInterval(heartInterval);
    heartInterval = null;
}

/* =========================
   💌 LOVE POPUP
========================= */
function showLovePopup(text) {
    if (!text) return;

    popupText.innerText = text; // actual love message
    popup.classList.remove("hidden");

    // auto close after 4s
    setTimeout(() => {
        closeLovePopup();
    }, 4000);
}

function closeLovePopup() {
    popup.classList.add("hidden");
}

function showLovePopupDelayed() {
    clearTimeout(messageTimeout);

    messageTimeout = setTimeout(() => {
        showLovePopup(music_list[track_index].message);
    }, 5000);
}

/* =========================
   📜 PLAYLIST
========================= */
music_list.forEach((track, index) => {
    let li = document.createElement("li");
    li.innerText = track.name;

    li.onclick = () => {
        track_index = index;
        loadTrack(index);
        playTrack();
    };

    playlist.appendChild(li);
});

/* =========================
   🚀 INIT
========================= */
loadTrack(track_index);