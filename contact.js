// GitHub Pages compatible contact form handler
// Uses Formspree for free email forwarding

const API_ENDPOINT = 'https://formspree.io/f/maqdqkwj'; // Replace with your actual endpoint

class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.formSuccess = document.getElementById('formSuccess');
    this.submitBtn = this.form?.querySelector('.submit-btn');
    this.init();
  }

  init() {
    if (!this.form) return;

    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    if (!this.validateForm()) {
      this.showError('Please fill in all required fields correctly.');
      return;
    }

    this.setLoading(true);

    try {
      const formData = new FormData(this.form);
      
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        this.showSuccess();
        this.form.reset();
        
        // Send notification to your email (Formspree handles this automatically)
        console.log('✅ Contact form submitted successfully!');
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      this.showError('Failed to send message. Please try again later.');
      console.error('Contact form error:', error);
    } finally {
      this.setLoading(false);
    }
  }

  validateForm() {
    const name = this.form.querySelector('#name').value.trim();
    const email = this.form.querySelector('#email').value.trim();
    const subject = this.form.querySelector('#subject').value.trim();
    const message = this.form.querySelector('#message').value.trim();

    if (!name || !email || !subject || !message) {
      return false;
    }

    if (!this.isValidEmail(email)) {
      return false;
    }

    return true;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  setLoading(isLoading) {
    if (this.submitBtn) {
      this.submitBtn.disabled = isLoading;
      this.submitBtn.textContent = isLoading ? 'Sending...' : 'Send Message';
    }
  }

  showSuccess() {
    if (this.formSuccess) {
      this.formSuccess.style.display = 'block';
      this.form.style.display = 'none';
      
      setTimeout(() => {
        this.formSuccess.style.display = 'none';
        this.form.style.display = 'flex';
      }, 5000);
    }
  }

  showError(message) {
    // Remove existing error messages
    const existingError = this.form.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    // Create and show new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: #ef4444;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 16px;
      font-size: 14px;
    `;

    this.form.insertBefore(errorDiv, this.form.firstChild);
    
    // Auto-remove error after 5 seconds
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  }
}

// Initialize contact form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ContactForm();
});
