<?php
require_once __DIR__ . '/../config.php';
cors();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonResponse(['error' => 'Method not allowed'], 405);
$data = requestJson();
foreach (array('name','email','message') as $field) if (empty(trim((string)(isset($data[$field]) ? $data[$field] : '')))) jsonResponse(array('error' => "$field is required"), 422);
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) jsonResponse(array('error' => 'A valid email is required'), 422);
try {
    $stmt = db()->prepare('INSERT INTO enquiries (name, email, topic, destination, message) VALUES (:name, :email, :topic, :destination, :message)');
    $stmt->execute(array('name' => trim($data['name']), 'email' => trim($data['email']), 'topic' => trim(isset($data['topic']) ? $data['topic'] : 'General question'), 'destination' => trim(isset($data['destination']) ? $data['destination'] : ''), 'message' => trim($data['message'])));
    jsonResponse(array('ok' => true, 'id' => (int) db()->lastInsertId()), 201);
} catch (Exception $error) { jsonResponse(array('error' => 'Unable to save enquiry'), 500); }
