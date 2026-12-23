<?php
$email = $_POST["email"] ?? "";
$password = $_POST["password"] ?? "";
echo "<h1> Вы ввели:, "
. htmlspecialchars($email, $password)
. "</h1>";
?>