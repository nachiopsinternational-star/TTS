document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  navToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');

  function checkScroll() {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // Toast notifications
  function showToast(message, type = 'success') {
    const toastWrap = document.getElementById('toast-wrap');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastWrap.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // Cart functionality
  const cartBtn = document.getElementById('cart-btn');
  const cartCount = document.getElementById('cart-count');

  cartBtn.addEventListener('click', function() {
    showToast('Cart functionality coming soon!', 'error');
  });

  // Form validation
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const inputs = form.querySelectorAll('input, textarea');
      let isValid = true;

      inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ef4444';
        } else {
          input.style.borderColor = '';
        }
      });

      if (isValid) {
        showToast('Form submitted successfully!', 'success');
        form.reset();
      } else {
        showToast('Please fill in all required fields.', 'error');
      }
    });
  });
});
