/* ============================================================
   IQRA EVENTS - Basic JavaScript
   Handles:
   1. Mobile navigation menu toggle
   2. Event card "Register" button quick selection
   3. Registration form validation and preview confirmation
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  // ---- 1. Mobile Navigation Toggle ----
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = siteNav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu when any navigation link or mobile CTA is clicked
    const navItems = siteNav.querySelectorAll('a');
    navItems.forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- 2. Registration Form Elements ----
  const form = document.getElementById('registrationForm');
  const formError = document.getElementById('formError');
  const confirmationBox = document.getElementById('confirmationBox');
  const confirmationMessage = document.getElementById('confirmationMessage');
  const confirmationSummary = document.getElementById('confirmationSummary');
  const resetFormBtn = document.getElementById('resetFormBtn');

  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const mobileInput = document.getElementById('mobile');
  const regNumberInput = document.getElementById('regNumber');
  const departmentSelect = document.getElementById('department');
  const eventSelect = document.getElementById('eventSelect');
  const ticketCategorySelect = document.getElementById('ticketCategory');
  const commentsInput = document.getElementById('comments');

  // Helper: Clear error highlights
  function clearErrors() {
    formError.hidden = true;
    formError.textContent = '';

    const invalidFields = form.querySelectorAll('.input-error');
    invalidFields.forEach(function (field) {
      field.classList.remove('input-error');
    });
  }

  // Helper: Show an error message and highlight the field
  function showError(message, field) {
    formError.textContent = message;
    formError.hidden = false;

    if (field) {
      field.classList.add('input-error');
      field.focus();
    }
  }

  // Helper: Safely add a row to the confirmation summary list (prevents HTML injection)
  function addSummaryRow(label, value) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    confirmationSummary.appendChild(dt);
    confirmationSummary.appendChild(dd);
  }

  // Remove red highlight as soon as user starts correcting a field
  if (form) {
    form.addEventListener('input', function (event) {
      if (event.target.classList && event.target.classList.contains('input-error')) {
        event.target.classList.remove('input-error');
      }
    });

    form.addEventListener('change', function (event) {
      if (event.target.classList && event.target.classList.contains('input-error')) {
        event.target.classList.remove('input-error');
      }
    });
  }

  // ---- 3. Quick Select Event from Upcoming Events Cards ----
  const eventButtons = document.querySelectorAll('.event-register-btn');
  eventButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selectedEventName = button.getAttribute('data-event');

      // Show the form again if confirmation box is currently displayed
      if (confirmationBox && !confirmationBox.hidden) {
        confirmationBox.hidden = true;
        form.hidden = false;
      }

      if (eventSelect && selectedEventName) {
        eventSelect.value = selectedEventName;
        eventSelect.classList.remove('input-error');
      }

      // Smoothly scroll to the registration card
      const registerSection = document.getElementById('register');
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Focus the Full Name input after a short delay
      window.setTimeout(function () {
        if (fullNameInput) {
          fullNameInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // ---- 4. Form Validation and Preview Confirmation ----
  if (form) {
    form.addEventListener('submit', function (event) {
      // Stop the page from reloading
      event.preventDefault();
      clearErrors();

      const fullName = fullNameInput.value.trim();
      const email = emailInput.value.trim();
      const mobile = mobileInput.value.trim();
      const regNumber = regNumberInput.value.trim();
      const department = departmentSelect.value;
      const selectedEvent = eventSelect.value;
      const ticketCategory = ticketCategorySelect.value;
      const comments = commentsInput.value.trim();

      // Basic email format pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      // Count digits in mobile number (accepts dashes, spaces, or + prefix)
      const mobileDigits = mobile.replace(/\D/g, '');

      if (fullName.length < 3) {
        showError('Please enter your full name (at least 3 characters).', fullNameInput);
        return;
      }

      if (!emailPattern.test(email)) {
        showError('Please enter a valid university email address.', emailInput);
        return;
      }

      if (mobileDigits.length < 10) {
        showError('Please enter a valid mobile number (at least 10 digits).', mobileInput);
        return;
      }

      if (regNumber.length < 2) {
        showError('Please enter your student registration number.', regNumberInput);
        return;
      }

      if (!department) {
        showError('Please select your department from the list.', departmentSelect);
        return;
      }

      if (!selectedEvent) {
        showError('Please choose an event to register for.', eventSelect);
        return;
      }

      if (!ticketCategory) {
        showError('Please select a ticket category.', ticketCategorySelect);
        return;
      }

      // Build safe text confirmation summary
      confirmationMessage.textContent =
        'Got it, ' +
        fullName +
        '. Below is your preview slip for ' +
        selectedEvent +
        '.';

      confirmationSummary.innerHTML = '';
      addSummaryRow('Name', fullName);
      addSummaryRow('Email', email);
      addSummaryRow('Mobile', mobile);
      addSummaryRow('Reg. No.', regNumber);
      addSummaryRow('Department', department);
      addSummaryRow('Event', selectedEvent);
      addSummaryRow('Category', ticketCategory);

      if (comments) {
        addSummaryRow('Notes', comments);
      }

      // Swap form for confirmation message
      form.hidden = true;
      confirmationBox.hidden = false;
      confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // ---- 5. Reset Form to Register Again ----
  if (resetFormBtn && form && confirmationBox) {
    resetFormBtn.addEventListener('click', function () {
      form.reset();
      clearErrors();
      confirmationBox.hidden = true;
      form.hidden = false;
      fullNameInput.focus();
    });
  }
});
