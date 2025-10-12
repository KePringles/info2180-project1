// Handles the Newsletter form message without changing your HTML.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.newsletter form');
    if (!form) return;
  
    const emailInput = form.querySelector('input[type="email"]');
    const messageBox = document.querySelector('.newsletter .message');
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = (emailInput.value || '').trim();

      const isValidEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  
      const valid = value.length > 0 && isValidEmail(value);
    
      if (!valid) {
        if (messageBox) messageBox.textContent = 'Please enter a valid email address.';
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.focus();
        return;
      }
      if(messageBox) { 
        
        messageBox.textContent = `Thank you! Your email address ${value} has been added to our mailing list!`;
      
      }
      form.reset();
    });
  });
  