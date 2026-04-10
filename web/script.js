// Lead form submission
const form = document.getElementById('lead-form');
const message = document.getElementById('form-message');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name  = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!name || !email) {
            message.style.color = '#f87171';
            message.textContent = 'Please fill in your name and email.';
            return;
        }

        // Basic email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            message.style.color = '#f87171';
            message.textContent = 'Please enter a valid email address.';
            return;
        }

        // Simulate submission — replace with real endpoint / API call
        message.style.color = '#a78bfa';
        message.textContent = '✓ Got it! I\'ll be in touch within 24 hours.';
        form.reset();
    });
}

