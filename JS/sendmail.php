<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars(trim($_POST["name"]));
    $mail = htmlspecialchars(trim($_POST["mail"]));
    $subject = htmlspecialchars(trim($_POST["subject"]));
    $message = htmlspecialchars(trim($_POST["message"]));

    $to = "doctor@carlosbrambila.com";  // Replace with your real email
    $headers = "From: $name <$mail>" . "\r\n" .
        "Reply-To: $mail" . "\r\n" .
        "Content-Type: text/plain; charset=UTF-8";

    $body = "Nombre: $name\nCorreo: $mail\nAsunto: $subject\nMensaje:\n$message";

    if (mail($to, $subject, $body, $headers)) {
        echo "Mensaje enviado correctamente.";
    } else {
        echo "Error al enviar el mensaje.";
    }
} else {
    echo "Método de solicitud no válido.";
}
?>
