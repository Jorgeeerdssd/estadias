<?php
header('Content-Type: application/json');
include '../conexionBD.php'; // Ajusta si tu archivo de conexión tiene otro nombre

$sql = "SELECT id_p, Nombre_proveedor, direccion, numero_contacto, estatus FROM proveedores WHERE estatus = 1";
$result = $conn->query($sql);

$proveedores = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $proveedores[] = $row;
    }
}
echo json_encode($proveedores);
$conn->close();
?>