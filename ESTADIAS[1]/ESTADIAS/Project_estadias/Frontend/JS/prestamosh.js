document.addEventListener('DOMContentLoaded', function () {
  // --- utilitario para mostrar mensajes bonitos ---
  function mostrarMensaje(texto, tipo = 'exito', contenedorId = 'mensaje-global') {
    let box = document.getElementById(contenedorId);
    if (!box) {
      box = document.createElement('div');
      box.id = contenedorId;
      box.className = 'mensaje';
      document.body.appendChild(box);
    }
    box.className = 'mensaje';
    if (tipo === 'exito') box.classList.add('exito');
    else if (tipo === 'error') box.classList.add('error');

    box.textContent = texto;
    box.style.display = 'block';
    box.style.opacity = '1';

    setTimeout(() => {
      box.style.opacity = '0';
      setTimeout(() => { box.style.display = 'none'; }, 300);
    }, 3000);
  }

  // === IDs corregidos ===
  const secciones = {
    listar: document.getElementById('lista-prestamos'),
    agregar: document.getElementById('form-agregar'),
    actualizar: document.getElementById('form-actualizar'),
    eliminar: document.getElementById('form-eliminar')
  };

  const botones = {
    listar: document.getElementById('btn-listar'),
    agregar: document.getElementById('btn-agregar'),
    actualizar: document.getElementById('btn-actualizar'),
    eliminar: document.getElementById('btn-eliminar')
  };

  function mostrarSeccion(nombre) {
    Object.values(secciones).forEach(sec => sec.classList.remove('active'));
    Object.values(botones).forEach(btn => btn.classList.remove('active'));
    secciones[nombre].classList.add('active');
    botones[nombre].classList.add('active');
    if (nombre === 'listar') cargarPrestamos();
  }

  botones.listar.onclick    = () => mostrarSeccion('listar');
  botones.agregar.onclick   = () => mostrarSeccion('agregar');
  botones.actualizar.onclick= () => mostrarSeccion('actualizar');
  botones.eliminar.onclick  = () => mostrarSeccion('eliminar');

  // --- LISTAR ---
  function cargarPrestamos() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../../../Backend/Prestamos/listar_prestamo.php', true);

    xhr.onload = function () {
      const tbody = document.querySelector('#tabla-prestamos tbody');
      tbody.innerHTML = '';

      if (xhr.status === 200) {
        let prestamos;
        try {
          prestamos = JSON.parse(xhr.responseText);
        } catch (e) {
          tbody.innerHTML = '<tr><td colspan="6">Error al analizar respuesta.</td></tr>';
          return;
        }

        if (!Array.isArray(prestamos) || prestamos.length === 0) {
          tbody.innerHTML = '<tr><td colspan="6">No hay préstamos registrados.</td></tr>';
        } else {
          prestamos.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${p.id_prestamo}</td>
              <td>${p.id_herramienta}</td>
              <td>${p.id_empleado}</td>
              <td>${p.fecha_prestamo}</td>
              <td>${p.fecha_devolucion}</td>
              <td>${p.estado}</td>
            `;
            tbody.appendChild(tr);
          });
        }
      } else {
        tbody.innerHTML = '<tr><td colspan="6">Error de conexión al backend.</td></tr>';
      }
    };

    xhr.onerror = function () {
      document.querySelector('#tabla-prestamos tbody')
        .innerHTML = '<tr><td colspan="6">Error de red.</td></tr>';
    };

    xhr.send();
  }

  cargarPrestamos();

  // --- AGREGAR ---
  const formAgregar = document.getElementById('agregar-prestamo');
  if (formAgregar) {
    formAgregar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formAgregar);

      fetch('../../../Backend/Prestamos/agregar_prestamo.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formAgregar.reset();
            cargarPrestamos();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ACTUALIZAR ---
  const formActualizar = document.getElementById('actualizar-prestamo');
  if (formActualizar) {
    formActualizar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formActualizar);

      fetch('../../../Backend/Prestamos/actualizar_prestamo.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formActualizar.reset();
            cargarPrestamos();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ELIMINAR (borrado lógico) ---
  const formEliminar = document.getElementById('eliminar-prestamo');
  if (formEliminar) {
    formEliminar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formEliminar);

      fetch('../../../Backend/Prestamos/eliminar_prestamo.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formEliminar.reset();
            cargarPrestamos();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }
});
