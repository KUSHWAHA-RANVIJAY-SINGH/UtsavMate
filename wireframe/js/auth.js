document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('vendor-register-form');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const businessName = document.getElementById('business-name').value;
            // In a real application, you would handle registration logic here.
            alert(`Welcome, ${businessName}! Your account has been created. You can now log in.`);
            registerForm.reset();
            // Redirect to login page or dashboard
             window.location.href = 'vendor-dashboard.html';
        });
    }
});
