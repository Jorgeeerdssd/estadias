<?php
include 'conexionBD.php';
echo "✅ Conectado correctamente a la BD";


$res = $conn->query("SHOW COLUMNS FROM usuarios");
while ($row = $res->fetch_assoc()) {
    echo $row['Field']."<br>";
}
