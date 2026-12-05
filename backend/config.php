<?php
// PHP 5.5-compatible configuration and database helpers for the bundled WAMP runtime.
function loadEnv($path) {
    if (!is_readable($path)) return;
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) continue;
        $parts = explode('=', $line, 2);
        $_ENV[trim($parts[0])] = trim($parts[1], " \t\n\r\0\x0B\"");
    }
}
loadEnv(__DIR__ . '/.env');
function envValue($key, $fallback = null) { return isset($_ENV[$key]) ? $_ENV[$key] : (getenv($key) !== false ? getenv($key) : $fallback); }
function db() {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $driver = envValue('DB_DRIVER', 'sqlite');
    if ($driver === 'sqlite' && in_array('sqlite', PDO::getAvailableDrivers(), true)) {
        $path = envValue('DB_SQLITE_PATH', __DIR__ . '/data/airwing.sqlite');
        $folder = dirname($path);
        if (!is_dir($folder)) @mkdir($folder, 0775, true);
        $pdo = new PDO('sqlite:' . $path, null, null, array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC));
        return $pdo;
    }
    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', envValue('DB_HOST','127.0.0.1'), envValue('DB_PORT','3306'), envValue('DB_NAME','ewing_airways'));
    $pdo = new PDO($dsn, (string) envValue('DB_USER','root'), (string) envValue('DB_PASSWORD',''), array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC));
    return $pdo;
}
function jsonResponse($data, $status = 200) { http_response_code($status); header('Content-Type: application/json; charset=utf-8'); echo json_encode($data); exit; }
function requestJson() { $data = json_decode(file_get_contents('php://input'), true); return is_array($data) ? $data : array(); }
function cors() { header('Access-Control-Allow-Origin: ' . envValue('API_ORIGIN','*')); header('Access-Control-Allow-Headers: Content-Type'); header('Access-Control-Allow-Methods: GET, POST, OPTIONS'); if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit; }
