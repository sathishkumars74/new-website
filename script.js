function sendMessage(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    document.getElementById('response').innerText = `Thanks ${name}! We’ll contact you soon.`;
    event.target.reset();
}
function toggleOverlay() {
    const overlay = document.getElementById('pricingOverlay');
    overlay.classList.toggle('active');
}

function redirectSignup() {
    window.location.href = "signup.html";
}
// Toggle overlay (used by your "View PC Build Pricing" button)
function toggleOverlayPC() {
  const overlay = document.getElementById('pcPricingOverlay');
  overlay.classList.toggle('active');
}

// Close button handler (delegated below)
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('pcPricingOverlay');
  if (!overlay) return;

  // Delegate clicks on price cards
  overlay.querySelectorAll('.price-card').forEach(card => {
    card.addEventListener('click', () => {
      const plan = card.dataset.plan || 'custom';
      // redirect with a query param (so signup can prefill plan if you want)
      window.location.href = `signup.html?plan=${encodeURIComponent(plan)}`;
    });
  });

  // close button
  const closeBtn = overlay.querySelector('.overlay-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      overlay.classList.remove('active');
    });
  }
});
