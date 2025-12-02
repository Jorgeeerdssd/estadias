document.addEventListener('DOMContentLoaded', function () {
  // --- utilitario para mostrar mensajes bonitos ---
  function mostrarMensaje(texto, tipo = 'exito', contenedorId = 'mensaje-global') {
    let box = document.getElementById(contenedorId);
    if (!box) {
      box = document.createElement('div');
      box.id = contenedorId;
      box.className = 'mensaje'; // clase base
      document.body.appendChild(box);
    }

    // Reinicia siempre la clase base
    box.className = 'mensaje';

    // Agrega el tipo (exito o error)
    if (tipo === 'exito') {
      box.classList.add('exito');
    } else if (tipo === 'error') {
      box.classList.add('error');
    }

    box.textContent = texto;
    box.style.display = 'block';
    box.style.opacity = '1';

    // Ocultar con fade-out
    setTimeout(() => {
      box.style.opacity = '0';
      setTimeout(() => {
        box.style.display = 'none';
      }, 300);
    }, 3000);
  }

  const secciones = {
    listar: document.getElementById('lista-proveedores'),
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
    if (nombre === 'listar') cargarProveedores();
  }

  botones.listar.onclick    = () => mostrarSeccion('listar');
  botones.agregar.onclick   = () => mostrarSeccion('agregar');
  botones.actualizar.onclick= () => mostrarSeccion('actualizar');
  botones.eliminar.onclick  = () => mostrarSeccion('eliminar');

  // --- LISTAR ---
  function cargarProveedores() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../../../Backend/Provedor/listar_proveedores.php', true);

    xhr.onload = function () {
      const tbody = document.querySelector('#tabla-proveedores tbody');
      tbody.innerHTML = '';

      if (xhr.status === 200) {
        let proveedores;
        try {
          proveedores = JSON.parse(xhr.responseText);
        } catch (e) {
          tbody.innerHTML = '<tr><td colspan="5">Error al analizar respuesta.</td></tr>';
          return;
        }

        if (!Array.isArray(proveedores)) {
          tbody.innerHTML = '<tr><td colspan="5">Error al cargar proveedores.</td></tr>';
          return;
        }

        if (proveedores.length === 0) {
          tbody.innerHTML = '<tr><td colspan="5">No hay proveedores registrados.</td></tr>';
        } else {
          proveedores.forEach(function (p) {
            const tr = document.createElement('tr');
            tr.innerHTML =
              '<td>' + p.id_p + '</td>' +
              '<td>' + p.Nombre_proveedor + '</td>' +
              '<td>' + p.direccion + '</td>' +
              '<td>' + p.numero_contacto + '</td>' +
              '<td>' + (p.estatus == 1 ? 'Activo' : 'Inactivo') + '</td>';
            tbody.appendChild(tr);
          });
        }
      } else {
        tbody.innerHTML = '<tr><td colspan="5">Error de conexión al backend.</td></tr>';
      }
    };

    xhr.onerror = function () {
      document.querySelector('#tabla-proveedores tbody')
        .innerHTML = '<tr><td colspan="5">Error de red.</td></tr>';
    };

    xhr.send();
  }
  cargarProveedores();

  // Navegación rápida
  const cardProv = document.getElementById('card-proveedores');
  if (cardProv) cardProv.onclick = () =>
    window.location.href = '../Pantallas/Provedor/indexp.html';

  // --- AGREGAR ---
  const formAgregar = document.getElementById('agregar-proveedor');
  if (formAgregar) {
    formAgregar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formAgregar);

      fetch('../../../Backend/Provedor/agregar_proveedor.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formAgregar.reset();
            cargarProveedores();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ACTUALIZAR ---
  const formActualizar = document.getElementById('actualizar-proveedor');
  if (formActualizar) {
    formActualizar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formActualizar);

      fetch('../../../Backend/Provedor/actualizar_proveedor.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formActualizar.reset();
            cargarProveedores();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ELIMINAR (borrado lógico) ---
  const formEliminar = document.getElementById('eliminar-proveedor');
  if (formEliminar) {
    formEliminar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formEliminar);

      fetch('../../../Backend/Provedor/eliminar_proveedor.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formEliminar.reset();
            cargarProveedores();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }
});
