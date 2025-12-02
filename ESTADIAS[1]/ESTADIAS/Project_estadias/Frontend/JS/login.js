// Animación al pasar el cursor por los inputs
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('mouseenter', () => {
        input.style.transition = 'box-shadow 0.3s, border-color 0.3s, background 0.3s';
        input.style.boxShadow = '0 0 8px #007bff';
        input.style.borderColor = '#007bff';
        input.style.background = '#f0f8ff';
    });
    input.addEventListener('mouseleave', () => {
        input.style.boxShadow = '';
        input.style.borderColor = '';
        input.style.background = '';
    });
    input.addEventListener('focus', () => {
        input.style.boxShadow = '0 0 12px #28a745';
        input.style.borderColor = '#28a745';
        input.style.background = '#e6ffe6';
    });
    input.addEventListener('blur', () => {
        input.style.boxShadow = '';
        input.style.borderColor = '';
        input.style.background = '';
    });
});

// Animación para el botón de login
const loginBtn = document.querySelector('button[type="submit"]');
if (loginBtn) {
    loginBtn.addEventListener('mouseenter', () => {
        loginBtn.style.transition = 'background 0.3s, transform 0.2s';
        loginBtn.style.background = '#007bff';
        loginBtn.style.transform = 'scale(1.05)';
        loginBtn.style.color = '#fff';
    });
    loginBtn.addEventListener('mouseleave', () => {
        loginBtn.style.background = '';
        loginBtn.style.transform = '';
        loginBtn.style.color = '';
    });
}

// Mostrar mensaje de error si existe el parámetro en la URL
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get('error');
    const errorDiv = document.getElementById('login-error');
    if (errorDiv && error) {
        let msg = '';
        if (error === 'campos') {
            msg = 'Por favor, completa todos los campos.';
        } else if (error === 'credenciales') {
            msg = 'Correo o contraseña incorrectos.';
        }
        errorDiv.textContent = msg;
        errorDiv.style.display = 'block';
        errorDiv.style.background = '#ffdddd';
        errorDiv.style.color = '#d8000c';
        errorDiv.style.padding = '10px';
        errorDiv.style.marginBottom = '15px';
        errorDiv.style.borderRadius = '8px';
        errorDiv.style.boxShadow = '0 2px 8px rgba(216,0,12,0.15)';
    }
});