document.addEventListener('DOMContentLoaded', () => {
    // Toggle password visibility
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });

    // Handle Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;

            try {
                // Here you would typically make an API call to your backend
                // For demo purposes, we'll simulate a successful login
                const userData = {
                    email,
                    name: email.split('@')[0], // Demo: use email prefix as name
                    token: 'demo-token-' + Date.now()
                };

                // Store user data
                if (remember) {
                    localStorage.setItem('userData', JSON.stringify(userData));
                } else {
                    sessionStorage.setItem('userData', JSON.stringify(userData));
                }

                // Redirect to home page
                window.location.href = 'index.html';
            } catch (error) {
                showNotification('error', 'Invalid email or password. Please try again.');
            }
        });
    }

    // Handle Signup Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Validate passwords match
            if (password !== confirmPassword) {
                showNotification('error', 'Passwords do not match. Please try again.');
                return;
            }

            // Validate password strength
            if (password.length < 8) {
                showNotification('error', 'Password must be at least 8 characters long.');
                return;
            }

            try {
                // Here you would typically make an API call to your backend
                // For demo purposes, we'll simulate a successful signup
                const userData = {
                    name: fullName,
                    email,
                    token: 'demo-token-' + Date.now()
                };

                // Store user data
                sessionStorage.setItem('userData', JSON.stringify(userData));

                // Redirect to home page
                window.location.href = 'index.html';
            } catch (error) {
                showNotification('error', 'Error creating account. Please try again.');
            }
        });
    }
});

// Notification function
function showNotification(type, message) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}-notification`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i>
            <p>${message}</p>
        </div>
        <button class="close-notification"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Close button
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
} 