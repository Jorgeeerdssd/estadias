<?php
header('Content-Type: application/json');
include '../conexionBD.php'; // Ajusta la ruta si es distinta

// Selecciona las columnas que realmente quieres mostrar
$sql = "SELECT 
            id_herramienta   AS id,
            clave,
            nombre_herramienta AS nombre,
            cantidad,
            descripcion,
            precio,
            proveedor,
            estatus
        FROM herramientas
        WHERE estatus = 1";

$result = $conn->query($sql);

$herramientas = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $herramientas[] = $row;
    }
}

echo json_encode($herramientas, JSON_UNESCAPED_UNICODE);
$conn->close();
