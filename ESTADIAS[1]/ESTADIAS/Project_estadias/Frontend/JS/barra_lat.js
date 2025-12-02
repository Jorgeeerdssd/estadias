function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

// Cerrar la barra lateral al hacer clic fuera de ella
document.addEventListener('mousedown', function(event) {
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.querySelector('.menu-btn');
    if (sidebar.classList.contains('open')) {
        // Si el clic NO es dentro de la barra lateral ni en el botón del menú
        if (
            !sidebar.contains(event.target) &&
            (!menuBtn || event.target !== menuBtn)
        ) {
            sidebar.classList.remove('open');
        }
    }
});