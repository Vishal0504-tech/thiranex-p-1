/**
 * contact.js - Accessible Form Validation
 * Adheres strictly to WCAG 2.2 form validation and accessibility standards.
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBanner = document.getElementById('form-alert');
  
  if (!form || !alertBanner) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent standard page reload

    // Reset status banner
    alertBanner.style.display = 'none';
    alertBanner.className = 'form-status';
    alertBanner.removeAttribute('tabindex');

    // Field references
    const fields = {
      name: {
        element: document.getElementById('name'),
        errorElement: document.getElementById('name-error'),
        validate: (val) => val.trim().length > 0,
        errorMessage: 'Please enter your full name.'
      },
      email: {
        element: document.getElementById('email'),
        errorElement: document.getElementById('email-error'),
        validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
        errorMessage: 'Please enter a valid email address (e.g., name@example.com).'
      },
      subject: {
        element: document.getElementById('subject'),
        errorElement: document.getElementById('subject-error'),
        validate: (val) => val.trim().length > 0,
        errorMessage: 'Please enter a subject.'
      },
      message: {
        element: document.getElementById('message'),
        errorElement: document.getElementById('message-error'),
        validate: (val) => val.trim().length >= 15,
        errorMessage: 'Message must be at least 15 characters long.'
      }
    };

    let firstErrorField = null;
    let hasErrors = false;

    // Validate each field
    for (const key in fields) {
      const field = fields[key];
      const val = field.element.value;
      const isValid = field.validate(val);

      if (!isValid) {
        hasErrors = true;
        
        // Visual invalid style
        field.element.classList.add('is-invalid');
        field.element.classList.remove('is-valid');
        
        // Screen reader attributes
        field.element.setAttribute('aria-invalid', 'true');
        
        // Show field level error message
        field.errorElement.textContent = field.errorMessage;
        field.errorElement.style.display = 'flex';

        // Keep track of the first invalid field for focus management
        if (!firstErrorField) {
          firstErrorField = field.element;
        }
      } else {
        // Visual valid style
        field.element.classList.remove('is-invalid');
        field.element.classList.add('is-valid');
        
        // Reset screen reader attributes
        field.element.setAttribute('aria-invalid', 'false');
        
        // Hide field level error message
        field.errorElement.style.display = 'none';
        field.errorElement.textContent = '';
      }
    }

    if (hasErrors) {
      // 1. Show overall error banner with clear instructions
      alertBanner.classList.add('error');
      alertBanner.style.display = 'flex';
      
      // Inline visual content (warning icon + text)
      alertBanner.innerHTML = `
        <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        <span>The form contains errors. Please correct the fields highlighted in red below.</span>
      `;
      
      // 2. Shift keyboard focus to first error field so user can correct it immediately
      if (firstErrorField) {
        firstErrorField.focus();
      }
    } else {
      // Form is fully valid, send it via Web3Forms API
      const submitButton = form.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.textContent;
      
      // Update loading status
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
      
      alertBanner.className = 'form-status';
      alertBanner.style.display = 'flex';
      alertBanner.style.backgroundColor = 'rgba(167, 139, 250, 0.1)';
      alertBanner.style.border = '1px solid var(--secondary-color)';
      alertBanner.style.color = 'var(--secondary-color)';
      
      alertBanner.innerHTML = `
        <span>Sending your message, please wait...</span>
      `;
      
      const formData = new FormData(form);
      
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        
        // Reset sending inline styles
        alertBanner.style.backgroundColor = '';
        alertBanner.style.border = '';
        alertBanner.style.color = '';
        
        if (data.success) {
          alertBanner.classList.add('success');
          alertBanner.innerHTML = `
            <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span>Success! Your message has been sent successfully. Thank you!</span>
          `;
          
          form.reset();
          
          // Clear all validity classes
          for (const key in fields) {
            const field = fields[key];
            field.element.classList.remove('is-valid', 'is-invalid');
            field.element.removeAttribute('aria-invalid');
          }
          
          // Shift focus to success banner so screen readers read it immediately
          alertBanner.setAttribute('tabindex', '-1');
          alertBanner.focus();
        } else {
          throw new Error(data.message || 'Something went wrong.');
        }
      })
      .catch(error => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        
        // Reset sending inline styles
        alertBanner.style.backgroundColor = '';
        alertBanner.style.border = '';
        alertBanner.style.color = '';
        
        alertBanner.classList.add('error');
        alertBanner.innerHTML = `
          <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
          </svg>
          <span>Error: ${error.message}</span>
        `;
        
        alertBanner.setAttribute('tabindex', '-1');
        alertBanner.focus();
      });
    }
  });
}
