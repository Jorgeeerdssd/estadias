<?php
include 'conexionBD.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $correo     = $_POST['correo'];
    $contrasena = $_POST['contrasena'];

    if (empty($correo) || empty($contrasena)) {
        header("Location: ../Frontend/Pantallas/Login.html?error=campos");
        exit;
    }

    // Buscar usuario por correo
    $sql  = "SELECT contraseña FROM usuarios WHERE correo = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $correo);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $row = $result->fetch_assoc();
        // Verificar contraseña en texto plano
        if ($contrasena === $row['contraseña']) {
            // session_start();
            // $_SESSION['usuario'] = $correo;
            header("Location: ../Frontend/Pantallas/index.html");
            exit;
        } else {
            header("Location: ../Frontend/Pantallas/Login.html?error=credenciales");
            exit;
        }
    } else {
        header("Location: ../Frontend/Pantallas/Login.html?error=credenciales");
        exit;
    }

    $stmt->close();
}
$conn->close();
?>
