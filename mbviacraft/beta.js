// The address and mailto draft work without clipboard access or JavaScript.
(() => {
  const copy = document.getElementById('copy-address');
  const address = document.getElementById('beta-address');
  const status = document.querySelector('.beta-status');
  if (!copy || !address || !status || !navigator.clipboard?.writeText) return;

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select the email address above and copy it manually.';
    }
  });
})();
