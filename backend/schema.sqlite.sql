CREATE TABLE IF NOT EXISTS flights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  flight_number TEXT NOT NULL UNIQUE,
  origin TEXT NOT NULL,
  origin_code TEXT NOT NULL,
  destination TEXT NOT NULL,
  destination_code TEXT NOT NULL,
  departure_time TEXT NOT NULL,
  arrival_time TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'on_time',
  airline TEXT NOT NULL DEFAULT 'Ewing Airways',
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  destination TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS trip_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token TEXT NOT NULL UNIQUE,
  email TEXT,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  departure_date TEXT NOT NULL,
  return_date TEXT,
  travellers TEXT NOT NULL,
  cabin TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'request_received',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO flights (flight_number, origin, origin_code, destination, destination_code, departure_time, arrival_time, status, airline) VALUES
('EW 222','Lagos','LOS','London','LHR','2026-12-05 12:45','2026-12-05 19:20','on_time','Ewing Airways'),
('EW 111','Dubai','DXB','Lagos','LOS','2026-12-05 14:30','2026-12-05 21:10','delayed','Ewing Airways'),
('EW 402','Lagos','LOS','Paris','CDG','2026-12-05 16:20','2026-12-05 23:15','boarding','Ewing Airways'),
('EW 512','London','LHR','New York','JFK','2026-12-05 18:15','2026-12-06 02:40','on_time','Ewing Airways');
