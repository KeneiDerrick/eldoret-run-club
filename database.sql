CREATE DATABASE IF NOT EXISTS eldoret_run_club;
USE eldoret_run_club;
CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(30) NOT NULL,
  running_level ENUM('Beginner','Intermediate','Advanced') DEFAULT 'Beginner',
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  location VARCHAR(180) NOT NULL,
  distance VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS event_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);
INSERT INTO events (title,description,event_date,event_time,location,distance) VALUES
('Sunrise Social Run','An easy-paced community run followed by stretching and coffee.','2027-01-10','06:30:00','Eldoret Sports Club','5 km'),
('Long Run Saturday','Build endurance with a relaxed group long run. Multiple pace groups.','2027-01-16','06:00:00','Kipchoge Training Grounds','12 km'),
('Track Speed Session','Intervals, warm-up drills and cooldown. Bring your stopwatch.','2027-01-20','17:30:00','Eldoret Stadium','6 km');
