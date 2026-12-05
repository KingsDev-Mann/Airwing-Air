<?php
require_once __DIR__ . '/../config.php';
cors();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonResponse(array('error' => 'Method not allowed'), 405);
$data = requestJson();
foreach (array('origin','destination','departure_date','travellers','cabin') as $field) if (empty(trim((string)(isset($data[$field]) ? $data[$field] : '')))) jsonResponse(array('error' => "$field is required"), 422);
$token = 'EW-' . strtoupper(substr(md5(uniqid('', true)), 0, 8));
try {
    $stmt = db()->prepare('INSERT INTO trip_requests (token, email, origin, destination, departure_date, return_date, travellers, cabin, status) VALUES (:token, :email, :origin, :destination, :departure_date, :return_date, :travellers, :cabin, :status)');
    $stmt->execute(array('token' => $token, 'email' => trim(isset($data['email']) ? $data['email'] : ''), 'origin' => trim($data['origin']), 'destination' => trim($data['destination']), 'departure_date' => trim($data['departure_date']), 'return_date' => trim(isset($data['return_date']) ? $data['return_date'] : ''), 'travellers' => trim($data['travellers']), 'cabin' => trim($data['cabin']), 'status' => 'request_received'));
    jsonResponse(array('ok' => true, 'token' => $token), 201);
} catch (Exception $error) { jsonResponse(array('error' => 'Unable to save trip request'), 500); }
