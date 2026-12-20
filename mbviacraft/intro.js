(() => {
  const video = document.querySelector('#intro');
  const player = video.closest('.via-identity');
  const controls = player.querySelector('.intro-controls');
  const play = player.querySelector('#play-intro');
  const sound = player.querySelector('#intro-audio');
  const skip = player.querySelector('#skip-intro');
  const fallback = player.querySelector('.intro-fallback');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let repeatsLeft = 0;

  function showLogo() {
    repeatsLeft = 0;
    video.pause();
    player.classList.remove('playing');
    video.hidden = true;
    if (document.activeElement === skip) play.focus({ preventScroll: true });
    skip.hidden = true;
  }

  function unavailable() {
    showLogo();
    controls.hidden = true;
    fallback.hidden = false;
  }

  async function start(plays = 1) {
    repeatsLeft = plays - 1;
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
    if (video.paused) return;
    player.classList.add('playing');
    skip.hidden = false;
    play.querySelector('span').textContent = 'Replay intro';
  });
  video.addEventListener('ended', () => {
    if (repeatsLeft > 0 && !motion.matches) start(repeatsLeft);
    else showLogo();
  });
  video.addEventListener('error', unavailable);
  play.addEventListener('click', () => start());
  skip.addEventListener('click', showLogo);
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.querySelector('span').textContent = video.muted ? 'Sound off' : 'Sound on';
    if (!video.muted && video.paused) start();
  });
  motion.addEventListener('change', () => {
    if (motion.matches) showLogo();
  });

  if (video.error || !video.canPlayType('video/mp4')) {
    unavailable();
    return;
  }
  controls.hidden = false;
  if (!motion.matches) start(3);
})();
