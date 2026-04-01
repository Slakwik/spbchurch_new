document.addEventListener('DOMContentLoaded', function() {
  // Hamburger menu
  var hamburger = document.querySelector('.hamburger');
  var navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });
  }

  // Audio player
  var audio = new Audio();
  audio.preload = 'none';
  var streamUrl = 'https://station.spbchurch.ru/radio';
  var isPlaying = false;

  var playBtn = document.getElementById('radio-play');
  var iconPlay = playBtn.querySelector('.icon-play');
  var iconPause = playBtn.querySelector('.icon-pause');
  var volumeSlider = document.getElementById('radio-volume');
  var eq = document.querySelector('.radio-eq');

  audio.volume = volumeSlider.value / 100;

  playBtn.addEventListener('click', function() {
    if (isPlaying) {
      audio.pause();
      audio.src = '';
      isPlaying = false;
      iconPlay.style.display = '';
      iconPause.style.display = 'none';
      eq.classList.remove('playing');
    } else {
      audio.src = streamUrl;
      audio.play();
      isPlaying = true;
      iconPlay.style.display = 'none';
      iconPause.style.display = '';
      eq.classList.add('playing');
    }
  });

  volumeSlider.addEventListener('input', function() {
    audio.volume = this.value / 100;
  });

  // Track info polling
  var trackEl = document.getElementById('radio-track');

  function fetchTrackInfo() {
    fetch('https://station.spbchurch.ru/status-json.xsl')
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var title = data.icestats.source.title;
        if (title) {
          trackEl.innerHTML = '<span class="track-label">Сейчас играет: </span><span class="track-title">' + title + '</span>';
        }
        setTimeout(fetchTrackInfo, 3000);
      })
      .catch(function() {
        setTimeout(fetchTrackInfo, 5000);
      });
  }

  fetchTrackInfo();
});
