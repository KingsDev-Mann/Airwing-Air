CREATE DATABASE IF NOT EXISTS ewing_airways CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ewing_airways;

CREATE TABLE IF NOT EXISTS enquiries (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  topic VARCHAR(80) NOT NULL DEFAULT 'General question',
  destination VARCHAR(120) NULL,
  message TEXT NOT NULL,
  status ENUM('new','in_progress','resolved') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_enquiries_status (status), INDEX idx_enquiries_created (created_at)
);

CREATE TABLE IF NOT EXISTS flights (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  flight_number VARCHAR(20) NOT NULL UNIQUE,
  airline VARCHAR(100) NOT NULL DEFAULT 'Ewing Airways',
  origin VARCHAR(120) NOT NULL, origin_code VARCHAR(8) NOT NULL,
  destination VARCHAR(120) NOT NULL, destination_code VARCHAR(8) NOT NULL,
  departure_time DATETIME NOT NULL, arrival_time DATETIME NULL,
  status ENUM('scheduled','boarding','on_time','delayed','cancelled','landed') NOT NULL DEFAULT 'scheduled',
  latitude DECIMAL(9,6) NULL, longitude DECIMAL(9,6) NULL, active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_flights_route (origin_code, destination_code), INDEX idx_flights_departure (departure_time)
);

INSERT IGNORE INTO flights (flight_number, origin, origin_code, destination, destination_code, departure_time, status, latitude, longitude) VALUES
('EW 402','Lagos','LOS','London','LHR',DATE_ADD(NOW(), INTERVAL 45 MINUTE),'on_time',6.5244,3.3792),
('EW 512','Dubai','DXB','Lagos','LOS',DATE_ADD(NOW(), INTERVAL 2 HOUR),'delayed',18.2,35.1),
('EW 221','Lagos','LOS','Paris','CDG',DATE_ADD(NOW(), INTERVAL 5 HOUR),'boarding',8.4,8.9);

CREATE TABLE IF NOT EXISTS trip_requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(24) NOT NULL UNIQUE,
  email VARCHAR(190) NULL,
  origin VARCHAR(120) NOT NULL,
  destination VARCHAR(120) NOT NULL,
  departure_date DATE NOT NULL,
  return_date DATE NULL,
  travellers VARCHAR(80) NOT NULL,
  cabin VARCHAR(40) NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'request_received',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
