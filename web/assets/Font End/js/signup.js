/* ═══════════════════════════════════════════════
   OUTFIQUE — SIGNUP PAGE
   signup.js
═══════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── DOM refs ────────────────────────────────── */
  const form        = document.getElementById('signupForm');
  const nameInput   = document.getElementById('name');
  const emailInput  = document.getElementById('email');
  const pwInput     = document.getElementById('password');
  const cfInput     = document.getElementById('confirm');
  const termsBox    = document.getElementById('terms');
  const submitBtn   = document.getElementById('submitBtn');
  const toast       = document.getElementById('toast');

  const strengthMeter = document.getElementById('strengthMeter');
  const strengthFill  = document.getElementById('strengthFill');
  const strengthLabel = document.getElementById('strengthLabel');

  /* ══════════════════════════════════════════════
     PASSWORD VISIBILITY TOGGLES
  ══════════════════════════════════════════════ */
  document.querySelectorAll('.field__toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const input    = document.getElementById(targetId);
      const isText   = input.type === 'text';

      input.type = isText ? 'password' : 'text';

      const open   = btn.querySelector('.eye-open');
      const closed = btn.querySelector('.eye-closed');
      open.style.display   = isText ? '' : 'none';
      closed.style.display = isText ? 'none' : '';

      /* Shift floating label baseline after type change */
      input.focus();
    });
  });

  /* ══════════════════════════════════════════════
     PASSWORD STRENGTH
  ══════════════════════════════════════════════ */
  const strengthLevels = [
    { score: 0,  label: '',        color: '',             width: '0%'   },
    { score: 1,  label: 'Weak',    color: '#b85c5c',      width: '25%'  },
    { score: 2,  label: 'Fair',    color: '#c9975e',      width: '50%'  },
    { score: 3,  label: 'Good',    color: '#a0b87a',      width: '75%'  },
    { score: 4,  label: 'Strong',  color: '#6a9e78',      width: '100%' },
  ];

  function getStrengthScore(pw) {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8)                      score++;
    if (/[A-Z]/.test(pw))                    score++;
    if (/[0-9]/.test(pw))                    score++;
    if (/[^A-Za-z0-9]/.test(pw))            score++;
    return score;
  }

  pwInput.addEventListener('input', () => {
    const pw    = pwInput.value;
    const score = getStrengthScore(pw);

    if (!pw) {
      strengthMeter.classList.remove('visible');
      return;
    }

    strengthMeter.classList.add('visible');

    const level = strengthLevels[score] || strengthLevels[4];
    strengthFill.style.width      = level.width;
    strengthFill.style.background = level.color;
    strengthLabel.textContent     = level.label;
    strengthLabel.style.color     = level.color;

    /* Live re-validate confirm if already touched */
    if (cfInput.closest('.field').classList.contains('is-invalid') ||
        cfInput.closest('.field').classList.contains('is-valid')) {
      validateField(cfInput);
    }
  });

  /* ══════════════════════════════════════════════
     VALIDATION RULES
  ══════════════════════════════════════════════ */
  const validators = {
    name(val) {
      if (!val.trim())           return 'Please enter your full name.';
      if (val.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    },
    email(val) {
      if (!val.trim())                         return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address.';
      return '';
    },
    password(val) {
      if (!val)          return 'Please create a password.';
      if (val.length < 8) return 'Password must be at least 8 characters.';
      if (getStrengthScore(val) < 2) return 'Use a mix of letters, numbers, and symbols.';
      return '';
    },
    confirm(val) {
      if (!val)               return 'Please confirm your password.';
      if (val !== pwInput.value) return 'Passwords do not match.';
      return '';
    },
  };

  /* ── Apply valid/invalid state to a field ────── */
  function applyState(field, errorMsg) {
    const wrapper = field.closest('.field');
    const errEl   = wrapper.querySelector('.field__error');

    if (errorMsg) {
      wrapper.classList.add('is-invalid');
      wrapper.classList.remove('is-valid');
      if (errEl) errEl.textContent = errorMsg;
    } else {
      wrapper.classList.remove('is-invalid');
      wrapper.classList.add('is-valid');
      if (errEl) errEl.textContent = '';
    }
  }

  function validateField(input) {
    const name = input.name;
    const fn   = validators[name];
    if (!fn) return true;

    const msg = fn(input.value);
    applyState(input, msg);
    return !msg;
  }

  /* ── Real-time validation on blur / input ───── */
  [nameInput, emailInput, pwInput, cfInput].forEach(input => {
    input.addEventListener('blur', () => validateField(input));

    input.addEventListener('input', () => {
      const wrapper = input.closest('.field');
      /* Only re-validate live after user has already blurred once */
      if (wrapper.classList.contains('is-invalid') || wrapper.classList.contains('is-valid')) {
        validateField(input);
      }
    });
  });

  /* ══════════════════════════════════════════════
     FORM SUBMIT
  ══════════════════════════════════════════════ */
  form.addEventListener('submit', e => {
    e.preventDefault();

    /* Validate all fields */
    const results = [
      validateField(nameInput),
      validateField(emailInput),
      validateField(pwInput),
      validateField(cfInput),
    ];

    /* Terms check */
    let termsOk = true;
    if (!termsBox.checked) {
      termsOk = false;
      termsBox.closest('.checkbox-row').classList.add('shake-row');
      setTimeout(() => termsBox.closest('.checkbox-row').classList.remove('shake-row'), 400);
    }

    const allValid = results.every(Boolean) && termsOk;
    if (!allValid) {
      /* Scroll to first error */
      const firstErr = form.querySelector('.field.is-invalid');
      if (firstErr) firstErr.querySelector('.field__input').focus();
      return;
    }

    /* ── Simulate submission ─────────────────── */
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-primary__text').textContent = 'Creating Account…';

    setTimeout(() => {
      showToast();
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-primary__text').textContent = 'Create My Account';
    }, 1800);
  });

  /* ══════════════════════════════════════════════
     TOAST
  ══════════════════════════════════════════════ */
  function showToast() {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3800);
  }

  /* ══════════════════════════════════════════════
     SOCIAL BUTTON FEEDBACK
  ══════════════════════════════════════════════ */
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const original = btn.querySelector('span:last-child').textContent;
      btn.querySelector('span:last-child').textContent = 'Redirecting…';
      btn.disabled = true;
      setTimeout(() => {
        btn.querySelector('span:last-child').textContent = original;
        btn.disabled = false;
      }, 1600);
    });
  });

  /* ══════════════════════════════════════════════
     STAGGERED FIELD ENTRANCE ANIMATION
  ══════════════════════════════════════════════ */
  const fields = document.querySelectorAll('.field, .social-btn, .divider, .checkbox-row, .btn-primary, .login-link');
  fields.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .45s ease, transform .45s ease';

    setTimeout(() => {
      el.style.opacity = '';
      el.style.transform = '';
    }, 350 + i * 60);
  });

})();