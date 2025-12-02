// valeMateria.js

document.addEventListener("DOMContentLoaded", () => {
  const secciones = document.querySelectorAll(".vm-section");
  const botones = document.querySelectorAll(".vm-btn");

  function mostrarSeccion(id) {
    secciones.forEach(sec => sec.classList.remove("active"));
    document.querySelector(id).classList.add("active");

    botones.forEach(btn => btn.classList.remove("active"));
    document.querySelector(`[id="btn-${id.split('-')[1]}"]`).classList.add("active");
  }

  // Botones de navegación
  document.getElementById("btn-listar").addEventListener("click", () => mostrarSeccion("#lista-vales"));
  document.getElementById("btn-agregar").addEventListener("click", () => mostrarSeccion("#form-agregar"));
  document.getElementById("btn-actualizar").addEventListener("click", () => mostrarSeccion("#form-actualizar"));
  document.getElementById("btn-eliminar").addEventListener("click", () => mostrarSeccion("#form-eliminar"));

  // Listar vales
  function cargarVales() {
    fetch("../../PHP/valeMateria/listar_vale.php")
      .then(res => res.json())
      .then(data => {
        const tbody = document.querySelector("#tabla-vm tbody");
        tbody.innerHTML = "";

        if (data.length === 0) {
          tbody.innerHTML = `<tr><td colspan="6">No hay vales registrados</td></tr>`;
          return;
        }

        data.forEach(v => {
          const fila = `
            <tr>
              <td>${v.id}</td>
              <td>${v.id_u}</td>
              <td>${v.id_m}</td>
              <td>${v.numero_piezas}</td>
              <td>${v.fecha}</td>
              <td>${v.estatus == 1 ? "Activo" : "Inactivo"}</td>
            </tr>`;
          tbody.innerHTML += fila;
        });
      })
      .catch(err => console.error("Error al cargar vales:", err));
  }

  cargarVales();

  // Agregar
  document.getElementById("agregar-vm").addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch("../../PHP/valeMateria/agregar_vale.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.text())
      .then(resp => {
        alert(resp);
        e.target.reset();
        cargarVales();
        mostrarSeccion("#lista-vales");
      })
      .catch(err => console.error(err));
  });

  // Actualizar
  document.getElementById("actualizar-vm").addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch("../../PHP/valeMateria/actualizar_vale.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.text())
      .then(resp => {
        alert(resp);
        e.target.reset();
        cargarVales();
        mostrarSeccion("#lista-vales");
      })
      .catch(err => console.error(err));
  });

  // Eliminar (lógica → cambia estatus a 0)
  document.getElementById("eliminar-vm").addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch("../../PHP/valeMateria/eliminar_vale.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.text())
      .then(resp => {
        alert(resp);
        e.target.reset();
        cargarVales();
        mostrarSeccion("#lista-vales");
      })
      .catch(err => console.error(err));
  });
});
