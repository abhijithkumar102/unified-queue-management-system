-- ========================================================
-- Unified Digital Queue Management System (UDQMS)
-- Seed Data File
-- ========================================================

USE udqms_db;

-- 1. Insert Initial Users
INSERT INTO users (id, full_name, email, password_hash, role, phone, is_verified) VALUES
(1, 'System Admin', 'admin@udqms.org', '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', 'admin', '+1 800-555-0199', 1),
(2, 'Dr. Sarah Connor', 'operator@udqms.org', '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', 'operator', '+1 800-555-0244', 1),
(3, 'Alex Johnson', 'user@udqms.org', '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', 'user', '+1 800-555-0311', 1);

-- 2. Insert Organizations
INSERT INTO organizations (id, name, type, icon, address, contact_email) VALUES
(1, 'City General Hospital', 'Hospital', 'Hospital', '742 Evergreen Terrace, Sector 4', 'contact@cityhospital.org'),
(2, 'National Apex Bank', 'Bank', 'Landmark', 'Financial Hub Plaza, Downtown', 'support@apexbank.com'),
(3, 'Passport Seva Kendra', 'Passport Office', 'FileText', 'Civic Center Wing B', 'help@passportseva.gov.in'),
(4, 'Regional Transport Office (RTO)', 'Government Office', 'Building2', 'Transport Bhawan, Ring Road', 'info@rtostate.gov.in'),
(5, 'State University Registrar', 'College', 'GraduationCap', 'University Main Campus', 'registrar@stateuniv.edu'),
(6, 'Central Railway Station', 'Railway', 'Train', 'Platform 1 Administrative Block', 'enquiry@railways.gov.in'),
(7, 'HealthCare Specialist Clinic', 'Clinic', 'Stethoscope', 'Medical Enclave, Suite 201', 'care@healthclinic.org'),
(8, 'Municipal Citizen Services', 'Municipality', 'Building', 'City Corporation Hall', 'services@municipality.gov.in');

-- 3. Insert Services
INSERT INTO services (id, organization_id, name, code, avg_service_time_mins, status) VALUES
(1, 1, 'Outpatient Cardiology OPD', 'CARD-OPD', 12, 'Active'),
(2, 1, 'Diagnostic Blood Test', 'LAB-TEST', 8, 'Active'),
(3, 2, 'Cash Deposit & Withdrawal', 'BANK-CASH', 5, 'Active'),
(4, 2, 'Foreign Exchange Desk', 'BANK-FOREX', 15, 'Active'),
(5, 3, 'Fresh Passport Verification', 'PASS-VERIF', 10, 'Active'),
(6, 4, 'Driving License Renewal', 'RTO-DL', 10, 'Active'),
(7, 5, 'Transcript & Degree Issue', 'UNIV-DOCS', 7, 'Active');

-- 4. Insert Active Queues
INSERT INTO queues (id, service_id, queue_name, status, max_daily_capacity, current_token_number) VALUES
(101, 1, 'Cardiology Morning Queue', 'Active', 100, 14),
(102, 2, 'Diagnostic Lab Counter A', 'Active', 150, 32),
(103, 3, 'Bank Cash Counter 2', 'Active', 200, 88),
(104, 5, 'Passport Verification Counter 4', 'Paused', 80, 19),
(105, 6, 'RTO Renewal Counter B', 'Active', 120, 40);

-- 5. Insert Sample Bookings
INSERT INTO bookings (id, user_id, service_id, organization_id, booking_date, time_slot, status, token_number) VALUES
(901, 3, 1, 1, CURRENT_DATE(), '09:30 AM', 'Active', 'CARD-1014'),
(902, 3, 1, 1, CURRENT_DATE(), '10:00 AM', 'Active', 'CARD-1015');

-- 6. Insert Sample Tokens
INSERT INTO tokens (id, token_number, booking_id, user_id, queue_id, status, priority, est_start_time) VALUES
(501, 'CARD-1014', 901, 3, 101, 'Serving', 0, NOW()),
(502, 'CARD-1015', 902, 3, 101, 'Waiting', 0, DATE_ADD(NOW(), INTERVAL 12 MINUTE));

-- 7. Insert Initial Notifications
INSERT INTO notifications (id, user_id, title, message, type, is_read) VALUES
(1, 3, 'Token Turn Approaching', 'Your token CARD-1015 is next in line at City General Hospital OPD. Please proceed to Counter 2.', 'alert', 0),
(2, 3, 'Booking Confirmed', 'Your queue ticket for Driving License Renewal at RTO has been successfully issued (Token RTO-0041).', 'info', 1);

-- 8. Insert Activity Logs
INSERT INTO activity_logs (id, user_id, action, details, ip_address) VALUES
(1, 1, 'Queue Paused', 'Paused queue #104 Passport Verification Counter 4', '127.0.0.1'),
(2, 2, 'Token Called', 'Called token CARD-1014 to Counter 1', '192.168.1.15');
