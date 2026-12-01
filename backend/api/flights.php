<?php
require_once __DIR__ . '/../config.php';
cors();
$from = trim((string)(isset($_GET['from']) ? $_GET['from'] : '')); $to = trim((string)(isset($_GET['to']) ? $_GET['to'] : ''));
try {
    $sql = 'SELECT flight_number, origin, destination, departure_time, arrival_time, status, airline FROM flights WHERE active = 1'; $params = [];
    if ($from !== '') { $sql .= ' AND (origin LIKE :from OR origin_code LIKE :from)'; $params['from'] = "%$from%"; }
    if ($to !== '') { $sql .= ' AND (destination LIKE :to OR destination_code LIKE :to)'; $params['to'] = "%$to%"; }
    $sql .= ' ORDER BY departure_time LIMIT 30'; $stmt = db()->prepare($sql); $stmt->execute($params); jsonResponse(array('ok' => true, 'flights' => $stmt->fetchAll()));
} catch (Exception $error) { jsonResponse(array('error' => 'Unable to load flights'), 500); }
