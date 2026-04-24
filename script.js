/* ============================================================
   COUNSEL — FORM HANDLING
   ============================================================
   Replace YOUR_EMAIL@example.com with your actual email if you
   want the mailto fallback to work before Formspree is set up.
   ============================================================ */

const FALLBACK_EMAIL = "YOUR_EMAIL@example.com";

const form = document.getElementById('earlyAccessForm');

if (form) {
  const submitBtn = document.getElementById('submitBtn');
  const formWrapper = document.getElementById('formWrapper');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    formError.classList.remove('show');

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const action = form.getAttribute('action');
    const formspreeConfigured = !action.includes('YOUR_FORMSPREE_ID');

    if (formspreeConfigured) {
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Sending...';

      try {
        const response = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          showSuccess();
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        formError.classList.add('show');
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Request Early Access';
      }
    } else {
      const subject = encodeURIComponent(`Counsel Early Access — ${data.name} (${data.company})`);
      const body = encodeURIComponent(
        `Name: ${data.name}\n` +
        `Email: ${data.email}\n` +
        `Company: ${data.company}\n` +
        `Role: ${data.role}\n` +
        `Notes: ${data.advisor_need || '(not specified)'}\n`
      );
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
      setTimeout(showSuccess, 800);
    }
  });

  function showSuccess() {
    formWrapper.style.display = 'none';
    formSuccess.classList.add('show');
  }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
