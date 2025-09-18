<?php

// Allow external domains requests (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// Handle Preflights requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método não permitido"]);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$errors = [];

if (empty($input['nome'])) {
    $errors['nome'] = 'Nome é obrigatório';
}

if (empty($input['telefone']) || !preg_match('/^\(\d{2}\) \d{5}-\d{4}$/', $input['telefone'])) {
    $errors['telefone'] = 'Telefone inválido';
}

if (empty($input['email']) || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'E-mail inválido';
}

if (empty($input['mensagem'])) {
    $errors['mensagem'] = 'Mensagem é obrigatória';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(["errors" => $errors]);
    exit;
}

echo json_encode([
    "success" => true,
    "message" => "Dados recebidos com sucesso",
    "data" => [
        "nome" => $input['nome'],
        "telefone" => $input['telefone'],
        "email" => $input['email'],
        "mensagem" => $input['mensagem']
    ]
]);
