(() => {
  const video = document.querySelector('#intro');
  const player = video.closest('.via-identity');
  const controls = player.querySelector('.intro-controls');
  const play = player.querySelector('#play-intro');
  const sound = player.querySelector('#intro-audio');
  const fallback = player.querySelector('.intro-fallback');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showLogo() {
    player.classList.remove('playing');
    video.hidden = true;
  }

  function unavailable() {
    showLogo();
    controls.hidden = true;
    fallback.hidden = false;
  }

  async function start() {
    video.hidden = false;
    if (video.currentTime) video.currentTime = 0;
    try {
      await video.play();
    } catch (error) {
      // A browser can require a gesture before it will start even muted video.
      if (error.name === 'NotAllowedError' || error.name === 'AbortError') showLogo();
      else unavailable();
    }
  }

  video.addEventListener('playing', () => {
    player.classList.add('playing');
    play.querySelector('span').textContent = 'Replay intro';
  });
  video.addEventListener('ended', showLogo);
  video.addEventListener('error', unavailable);
  play.addEventListener('click', start);
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.querySelector('span').textContent = video.muted ? 'Sound off' : 'Sound on';
    if (!video.muted) start();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) {
      video.pause();
      showLogo();
    }
  });

  if (video.error || !video.canPlayType('video/mp4')) {
    unavailable();
    return;
  }
  controls.hidden = false;
  if (!motion.matches) start();
})();
