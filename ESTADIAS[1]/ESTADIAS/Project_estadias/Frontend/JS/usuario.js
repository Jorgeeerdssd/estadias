// public/js/usuario.js
document.addEventListener('DOMContentLoaded', function () {
  // Mostrar mensajes en pantalla
  function mostrarMensaje(texto, tipo = 'exito', contenedorId = 'mensaje-global') {
    let box = document.getElementById(contenedorId);
    if (!box) {
      box = document.createElement('div');
      box.id = contenedorId;
      box.className = 'mensaje';
      document.body.appendChild(box);
    }
    box.className = 'mensaje';
    box.classList.toggle('exito', tipo === 'exito');
    box.classList.toggle('error', tipo === 'error');

    box.textContent = texto;
    box.style.display = 'block';
    box.style.opacity = '1';

    setTimeout(() => {
      box.style.opacity = '0';
      setTimeout(() => { box.style.display = 'none'; }, 300);
    }, 3000);
  }

  // Secciones y botones
  const secciones = {
    listar: document.getElementById('lista-usuarios'),
    agregar: document.getElementById('seccion-agregar'),
    actualizar: document.getElementById('seccion-actualizar'),
    eliminar: document.getElementById('seccion-eliminar')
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

    if (nombre === 'listar') cargarUsuarios();
  }

  botones.listar.onclick     = () => mostrarSeccion('listar');
  botones.agregar.onclick    = () => mostrarSeccion('agregar');
  botones.actualizar.onclick = () => mostrarSeccion('actualizar');
  botones.eliminar.onclick   = () => mostrarSeccion('eliminar');

  // Cargar usuarios
  function cargarUsuarios() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../../../Backend/Usuarios/listar_usuario.php', true);

    xhr.onload = function () {
      const tbody = document.querySelector('#tabla-usuarios tbody');
      tbody.innerHTML = '';

      if (xhr.status === 200) {
        let usuarios;
        try {
          usuarios = JSON.parse(xhr.responseText);
        } catch (e) {
          console.error('Error al analizar respuesta:', e, xhr.responseText);
          tbody.innerHTML = '<tr><td colspan="11">Error al analizar respuesta.</td></tr>';
          return;
        }

        if (!Array.isArray(usuarios) || usuarios.length === 0) {
          tbody.innerHTML = '<tr><td colspan="11">No hay usuarios registrados.</td></tr>';
        } else {
          usuarios.forEach(u => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${u.id_u}</td>
              <td>${u.nombres}</td>
              <td>${u.apellido_p}</td>
              <td>${u.apellido_m}</td>
              <td>${u.numero_celular}</td>
              <td>${u.direccion}</td>
              <td>${u.numero_seguro}</td>
              <td>${u.contacto_emergencia}</td>
              <td>${u.rol}</td>
              <td>${u.estatus == 1 ? 'Activo' : 'Inactivo'}</td>
              <td>${u.correo}</td>
            `;
            tbody.appendChild(tr);
          });
        }
      } else {
        tbody.innerHTML = '<tr><td colspan="11">Error de conexión al backend.</td></tr>';
      }
    };

    xhr.onerror = function () {
      document.querySelector('#tabla-usuarios tbody')
        .innerHTML = '<tr><td colspan="11">Error de red.</td></tr>';
    };

    xhr.send();
  }

  // Carga inicial
  cargarUsuarios();

  // Agregar usuario
  const formAgregar = document.getElementById('form-agregar');
  if (formAgregar) {
    formAgregar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formAgregar);

      fetch('../../../Backend/Usuarios/agregar_usuario.php', {  // ← espacio eliminado
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        mostrarMensaje(data.message, data.success ? 'exito' : 'error');
        if (data.success) {
          formAgregar.reset();
          cargarUsuarios();
        }
      })
      .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // Actualizar usuario
  const formActualizar = document.getElementById('form-actualizar');
  if (formActualizar) {
    formActualizar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formActualizar);

      fetch('../../../Backend/Usuarios/actualizar_usuario.php', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        mostrarMensaje(data.message, data.success ? 'exito' : 'error');
        if (data.success) {
          formActualizar.reset();
          cargarUsuarios();
        }
      })
      .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // Eliminar usuario
  const formEliminar = document.getElementById('form-eliminar');
  if (formEliminar) {
    formEliminar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formEliminar);

      fetch('../../../Backend/Usuarios/eliminar_usuario.php', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        mostrarMensaje(data.message, data.success ? 'exito' : 'error');
        if (data.success) {
          formEliminar.reset();
          cargarUsuarios();
        }
      })
      .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }
});
