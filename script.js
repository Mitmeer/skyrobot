document.addEventListener('DOMContentLoaded', () => {
  const clickableElements = document.querySelectorAll('.button, .icon-btn, button, [role="button"], .header__logo, .footer__logo, .footer__social, .card .icon-btn');
  clickableElements.forEach((el) => {
    el.addEventListener('click', (event) => {
      const tag = el.tagName.toLowerCase();
      const href = tag === 'a' ? el.getAttribute('href') : null;
      if (tag === 'a' && href && href !== '#' && href !== '#order') {
        return; // follow real links, except #order which opens modal
      }
      event.preventDefault();
      const label = (el.textContent || '').trim() || el.getAttribute('aria-label') || 'button';
      console.log('Clicked:', label);
    }, { passive: false });
  });

  // Modal open/close
  const modal = document.getElementById('order-modal');
  const successModal = document.getElementById('success-modal');
  const openLinks = document.querySelectorAll('a[href="#order"], .button[href="#order"]');
  const backdropCloseEls = document.querySelectorAll('[data-close-modal]');

  function openModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openSuccess() {
    if (!successModal) return;
    successModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeSuccess() {
    if (!successModal) return;
    successModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openLinks.forEach((lnk) => {
    lnk.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  backdropCloseEls.forEach((el) => {
    el.addEventListener('click', (e) => {
      const insideSuccess = e.currentTarget.closest('#success-modal');
      if (insideSuccess) closeSuccess(); else closeModal();
    });
  });

  // Success modal close on backdrop
  document.querySelectorAll('#success-modal [data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeSuccess);
  });

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeSuccess();
    }
  });

  // Validation and submit handling
  const submitBtn = document.querySelector('.modal__submit');
  const phoneInput = document.getElementById('order-phone');
  const emailInput = document.getElementById('order-email');

  function setError(inputEl, message) {
    const errorEl = document.querySelector(`.input__error-text[data-error-for="${inputEl.id}"]`);
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.style.display = message ? 'block' : 'none';
    inputEl.classList.toggle('input--error', Boolean(message));
    inputEl.classList.toggle('input--active', !message);
  }

  function validatePhone(value) {
    const digits = value.replace(/[^0-9+]/g, '');
    const re = /^\+7\d{10}$/;
    return re.test(digits);
  }

  function validateEmail(value) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return re.test(value.trim());
  }

  function validateForm() {
    let ok = true;
    if (!validatePhone(phoneInput.value)) {
      setError(phoneInput, 'Укажите телефон в формате +7XXXXXXXXXX');
      ok = false;
    } else {
      setError(phoneInput, '');
    }
    if (!validateEmail(emailInput.value)) {
      setError(emailInput, 'Укажите корректный email');
      ok = false;
    } else {
      setError(emailInput, '');
    }
    return ok;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => setError(phoneInput, ''));
  }
  if (emailInput) {
    emailInput.addEventListener('input', () => setError(emailInput, ''));
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      if (validateForm()) {
        closeModal();
        openSuccess();
      }
    });
  }

  // Success OK button
  const successOk = document.querySelector('#success-modal .success__ok');
  if (successOk) {
    successOk.addEventListener('click', () => {
      closeSuccess();
    });
  }
});


