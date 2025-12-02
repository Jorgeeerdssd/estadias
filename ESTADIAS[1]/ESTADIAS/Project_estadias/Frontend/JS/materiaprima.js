document.addEventListener('DOMContentLoaded', function () {
  // --- utilitario para mostrar mensajes ---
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

  // --- secciones ---
  const secciones = {
    listar: document.getElementById('lista-mp'),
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
    if (nombre === 'listar') cargarMateriaPrima();
  }

  botones.listar.onclick = () => mostrarSeccion('listar');
  botones.agregar.onclick = () => mostrarSeccion('agregar');
  botones.actualizar.onclick = () => mostrarSeccion('actualizar');
  botones.eliminar.onclick = () => mostrarSeccion('eliminar');

  // --- LISTAR ---
  function cargarMateriaPrima() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../../../Backend/MateriaPrima/listar_mp.php', true);

    xhr.onload = function () {
      const tbody = document.querySelector('#tabla-mp tbody');
      tbody.innerHTML = '';

      if (xhr.status === 200) {
        let materiales;
        try {
          materiales = JSON.parse(xhr.responseText);
        } catch (e) {
          tbody.innerHTML = '<tr><td colspan="9">Error al analizar respuesta.</td></tr>';
          return;
        }

        if (!Array.isArray(materiales) || materiales.length === 0) {
          tbody.innerHTML = '<tr><td colspan="9">No hay materia prima registrada.</td></tr>';
        } else {
          materiales.forEach(m => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${m.id_m}</td>
              <td>${m.clave}</td>
              <td>${m.nombre_material}</td>
              <td>${m.cantidad}</td>
              <td>${m.precio}</td>
              <td>${m.proveedor}</td>
              <td>${m.descripcion}</td>
              <td>${m.estatus}</td>
              <td>${m.numero_factura}</td>
            `;
            tbody.appendChild(tr);
          });
        }
      } else {
        tbody.innerHTML = '<tr><td colspan="9">Error de conexión al backend.</td></tr>';
      }
    };

    xhr.onerror = function () {
      document.querySelector('#tabla-mp tbody')
        .innerHTML = '<tr><td colspan="9">Error de red.</td></tr>';
    };

    xhr.send();
  }

  cargarMateriaPrima();

  // --- AGREGAR ---
  const formAgregar = document.getElementById('agregar-mp');
  if (formAgregar) {
    formAgregar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formAgregar);

      fetch('../../../Backend/MateriaPrima/agregar_mp.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formAgregar.reset();
            cargarMateriaPrima();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ACTUALIZAR ---
  const formActualizar = document.getElementById('actualizar-mp');
  if (formActualizar) {
    formActualizar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formActualizar);

      fetch('../../../Backend/MateriaPrima/actualizar_mp.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formActualizar.reset();
            cargarMateriaPrima();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }

  // --- ELIMINAR ---
  const formEliminar = document.getElementById('eliminar-mp');
  if (formEliminar) {
    formEliminar.addEventListener('submit', e => {
      e.preventDefault();
      const formData = new FormData(formEliminar);

      fetch('../../../Backend/MateriaPrima/eliminar_mp.php', {
        method: 'POST',
        body: formData
      })
        .then(res => res.json())
        .then(data => {
          mostrarMensaje(data.message, data.success ? 'exito' : 'error');
          if (data.success) {
            formEliminar.reset();
            cargarMateriaPrima();
          }
        })
        .catch(() => mostrarMensaje('Error de conexión', 'error'));
    });
  }
});
