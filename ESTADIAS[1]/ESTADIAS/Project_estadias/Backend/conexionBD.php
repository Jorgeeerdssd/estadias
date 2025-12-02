<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

$host     = "localhost";       // Servidor
$user     = "root";            // Usuario
$password = "";                // Contraseña
$dbname   = "estadias_prueba"; // Base de datos

// Crear conexión
$conn = new mysqli($host, $user, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// Establecer charset a utf8mb4 para acentos, emojis, etc.
if (!$conn->set_charset("utf8mb4")) {
    // En caso de que falle, muestra un aviso en el log
    error_log("Error cargando el conjunto de caracteres utf8mb4: " . $conn->error);
}
?>
