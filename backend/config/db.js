const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * UDQMS Complete Demo Data Store (44 Organizations & Explicit 186 Services)
 * Ensures every single organization (IDs 1..44) has explicit database services pre-seeded.
 */
const memoryDb = {
  users: [
    { id: 1, full_name: 'System Admin', email: 'admin@udqms.org', password_hash: '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', role: 'admin', phone: '+91 98000 11111', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', is_verified: 1, created_at: new Date().toISOString() },
    { id: 2, full_name: 'Dr. Sarah Connor (Operator)', email: 'operator@udqms.org', password_hash: '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', role: 'operator', phone: '+91 98000 22222', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', is_verified: 1, created_at: new Date().toISOString() },
    { id: 3, full_name: 'Alex Johnson (User A)', email: 'user@udqms.org', password_hash: '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', role: 'user', phone: '+91 98765 43210', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', is_verified: 1, created_at: new Date().toISOString() },
    { id: 4, full_name: 'Maria Garcia (User B)', email: 'maria@udqms.org', password_hash: '$2a$10$X7vQY0Z9g/3mU4G5t6H7e.y1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i', role: 'user', phone: '+91 91234 56789', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', is_verified: 1, created_at: new Date().toISOString() }
  ],

  organizations: [
    // BANKS (1..10)
    { id: 1, name: 'State Bank of India (SBI)', type: 'Bank', icon: 'Landmark', description: 'Retail banking, cash counter & customer service', address: 'Bengaluru – Demo Main Branch', active_waiting: 14, avg_wait_mins: 15, status: 'Active' },
    { id: 2, name: 'HDFC Bank', type: 'Bank', icon: 'Landmark', description: 'Personal banking, cash deposit & loan services', address: 'MG Road – Demo Branch', active_waiting: 9, avg_wait_mins: 10, status: 'Active' },
    { id: 3, name: 'ICICI Bank', type: 'Bank', icon: 'Landmark', description: 'Customer banking, passbook & forex desk', address: 'Indiranagar – Demo Branch', active_waiting: 11, avg_wait_mins: 12, status: 'Active' },
    { id: 4, name: 'Axis Bank', type: 'Bank', icon: 'Landmark', description: 'Cash withdrawal, cheque clearance & cards', address: 'Koramangala – Demo Branch', active_waiting: 7, avg_wait_mins: 8, status: 'Active' },
    { id: 5, name: 'Kotak Mahindra Bank', type: 'Bank', icon: 'Landmark', description: 'Wealth management, KYC & savings services', address: 'Jayanagar – Demo Branch', active_waiting: 6, avg_wait_mins: 7, status: 'Active' },
    { id: 6, name: 'Canara Bank', type: 'Bank', icon: 'Landmark', description: 'Public banking, pension desk & deposit counter', address: 'Electronic City – Demo Branch', active_waiting: 16, avg_wait_mins: 18, status: 'Active' },
    { id: 7, name: 'Bank of Baroda', type: 'Bank', icon: 'Landmark', description: 'Account opening, passbook printing & cash desk', address: 'Whitefield – Demo Branch', active_waiting: 12, avg_wait_mins: 14, status: 'Active' },
    { id: 8, name: 'Union Bank of India', type: 'Bank', icon: 'Landmark', description: 'Government scheme desk & retail banking', address: 'Hebbal – Demo Branch', active_waiting: 10, avg_wait_mins: 11, status: 'Active' },
    { id: 9, name: 'Punjab National Bank (PNB)', type: 'Bank', icon: 'Landmark', description: 'Cash counter, loans & senior citizen desk', address: 'Rajajinagar – Demo Branch', active_waiting: 15, avg_wait_mins: 16, status: 'Active' },
    { id: 10, name: 'IDBI Bank', type: 'Bank', icon: 'Landmark', description: 'Corporate & personal banking services', address: 'Marathahalli – Demo Branch', active_waiting: 5, avg_wait_mins: 6, status: 'Active' },

    // HOSPITALS (11..20)
    { id: 11, name: 'Apollo Hospitals', type: 'Hospital', icon: 'Hospital', description: 'Multispecialty hospital OPD & diagnostic lab', address: 'Bannerghatta Road – Demo Campus', active_waiting: 18, avg_wait_mins: 20, status: 'Active' },
    { id: 12, name: 'Manipal Hospitals', type: 'Hospital', icon: 'Hospital', description: 'OPD registration, cardiology & diagnostics', address: 'HAL Airport Road – Demo Unit', active_waiting: 15, avg_wait_mins: 16, status: 'Active' },
    { id: 13, name: 'Narayana Health', type: 'Hospital', icon: 'Hospital', description: 'Cardiac OPD, general consultation & pharmacy', address: 'Bommasandra – Demo Health City', active_waiting: 22, avg_wait_mins: 25, status: 'Active' },
    { id: 14, name: 'Fortis Hospital', type: 'Hospital', icon: 'Hospital', description: 'Outpatient consultation & lab services', address: 'Cunningham Road – Demo Unit', active_waiting: 13, avg_wait_mins: 14, status: 'Active' },
    { id: 15, name: 'Aster CMI Hospital', type: 'Hospital', icon: 'Hospital', description: 'Specialty OPD, pediatrics & diagnostics', address: 'Hebbal – Demo Unit', active_waiting: 11, avg_wait_mins: 12, status: 'Active' },
    { id: 16, name: 'Columbia Asia Hospital', type: 'Hospital', icon: 'Hospital', description: 'General medicine consultation & radiology', address: 'Yeshwanthpur – Demo Unit', active_waiting: 8, avg_wait_mins: 9, status: 'Active' },
    { id: 17, name: 'Kauvery Hospital', type: 'Hospital', icon: 'Hospital', description: 'Orthopedics OPD & emergency care desk', address: 'Electronic City – Demo Unit', active_waiting: 10, avg_wait_mins: 11, status: 'Active' },
    { id: 18, name: 'St. John\'s Medical College Hospital', type: 'Hospital', icon: 'Hospital', description: 'General OPD, central lab & pharmacy', address: 'Koramangala – Demo Unit', active_waiting: 25, avg_wait_mins: 28, status: 'Active' },
    { id: 19, name: 'Ramaiah Memorial Hospital', type: 'Hospital', icon: 'Hospital', description: 'Outpatient care, oncology & billing counter', address: 'MSR Nagar – Demo Campus', active_waiting: 14, avg_wait_mins: 15, status: 'Active' },
    { id: 20, name: 'Bangalore Baptist Hospital', type: 'Hospital', icon: 'Hospital', description: 'General medicine OPD & maternal care', address: 'Bellary Road – Demo Campus', active_waiting: 12, avg_wait_mins: 13, status: 'Active' },

    // GOVERNMENT (21..28)
    { id: 21, name: 'Regional Transport Office (RTO)', type: 'Government Office', icon: 'Building2', description: 'Driving licence, LL test & RC registration', address: 'Kasturi Nagar – Demo RTO Office', active_waiting: 30, avg_wait_mins: 35, status: 'Active' },
    { id: 22, name: 'Passport Seva Kendra', type: 'Passport Office', icon: 'FileText', description: 'Fresh passport application & document verification', address: 'Lalbagh Road – Demo Kendra', active_waiting: 20, avg_wait_mins: 22, status: 'Active' },
    { id: 23, name: 'Aadhaar Seva Kendra', type: 'Government Office', icon: 'Building2', description: 'New enrollment, mobile update & biometrics', address: 'Vijayanagar – Demo Centre', active_waiting: 28, avg_wait_mins: 30, status: 'Active' },
    { id: 24, name: 'Bangalore One Citizen Service Centre', type: 'Government Office', icon: 'Building2', description: 'Utility bills, certificates & municipal services', address: 'Jayanagar – Demo Centre', active_waiting: 17, avg_wait_mins: 18, status: 'Active' },
    { id: 25, name: 'Karnataka One Centre', type: 'Government Office', icon: 'Building2', description: 'State government citizen services & certificates', address: 'Malleshwaram – Demo Centre', active_waiting: 14, avg_wait_mins: 15, status: 'Active' },
    { id: 26, name: 'BBMP Citizen Service Centre', type: 'Government Office', icon: 'Building2', description: 'Property tax payment & khata services', address: 'Hudson Circle – Demo Office', active_waiting: 19, avg_wait_mins: 20, status: 'Active' },
    { id: 27, name: 'Revenue Department Office', type: 'Government Office', icon: 'Building2', description: 'Land records, income & caste certificates', address: 'KGRoad – Demo Taluk Office', active_waiting: 24, avg_wait_mins: 25, status: 'Active' },
    { id: 28, name: 'Municipal Corporation Office', type: 'Municipality', icon: 'Building', description: 'Civic permits, trade licence & public health', address: 'Corporation Circle – Demo Office', active_waiting: 16, avg_wait_mins: 17, status: 'Active' },

    // EDUCATION (29..34)
    { id: 29, name: 'Garden City University Registrar', type: 'College', icon: 'GraduationCap', description: 'Admissions, hall tickets & degree certificates', address: 'Old Madras Road – Demo Campus', active_waiting: 8, avg_wait_mins: 9, status: 'Active' },
    { id: 30, name: 'Bangalore University Administrative Office', type: 'College', icon: 'GraduationCap', description: 'Degree verification & transcript counter', address: 'Jnana Bharathi – Demo Campus', active_waiting: 21, avg_wait_mins: 24, status: 'Active' },
    { id: 31, name: 'Bengaluru City University Desk', type: 'College', icon: 'GraduationCap', description: 'Student admission & revaluation counter', address: 'Central College – Demo Campus', active_waiting: 13, avg_wait_mins: 14, status: 'Active' },
    { id: 32, name: 'University Examination Office', type: 'College', icon: 'GraduationCap', description: 'Hall ticket distribution & exam fee counter', address: 'University Campus – Demo Block', active_waiting: 18, avg_wait_mins: 19, status: 'Active' },
    { id: 33, name: 'College Admissions & Verification Office', type: 'College', icon: 'GraduationCap', description: 'Document verification & seat allotment', address: 'Educational Complex – Demo Hall', active_waiting: 10, avg_wait_mins: 11, status: 'Active' },
    { id: 34, name: 'Student Service & Certificate Centre', type: 'College', icon: 'GraduationCap', description: 'Student ID card, bus pass & bonafide desk', address: 'Student Union – Demo Centre', active_waiting: 7, avg_wait_mins: 8, status: 'Active' },

    // TRANSPORT (35..39)
    { id: 35, name: 'Indian Railways Reservation Centre', type: 'Railway', icon: 'Train', description: 'Passenger ticket booking, Tatkaal & refunds', address: 'SBC Majestic – Demo Station', active_waiting: 35, avg_wait_mins: 40, status: 'Active' },
    { id: 36, name: 'Railway Information & Enquiry Centre', type: 'Railway', icon: 'Train', description: 'Train running status & platform enquiry', address: 'Yeshwanthpur – Demo Station', active_waiting: 12, avg_wait_mins: 13, status: 'Active' },
    { id: 37, name: 'KSRTC Bus Service Centre', type: 'Transport', icon: 'Train', description: 'Long distance bus booking & luggage desk', address: 'Kempegowda Bus Station – Demo', active_waiting: 16, avg_wait_mins: 17, status: 'Active' },
    { id: 38, name: 'BMTC Pass & Service Centre', type: 'Transport', icon: 'Train', description: 'Commuter & student monthly bus pass counter', address: 'Shanthinagar TTMC – Demo Counter', active_waiting: 22, avg_wait_mins: 25, status: 'Active' },
    { id: 39, name: 'RTO Commercial Fleet Desk', type: 'Transport', icon: 'Building2', description: 'Commercial vehicle permits & fleet fitness', address: 'RTO Complex – Demo Counter 4', active_waiting: 15, avg_wait_mins: 16, status: 'Active' },

    // UTILITIES & PUBLIC SERVICES (40..44)
    { id: 40, name: 'India Post Office', type: 'Utilities', icon: 'Building', description: 'Speed post, parcel booking & savings counter', address: 'GPO Raj Bhavan Road – Demo Office', active_waiting: 14, avg_wait_mins: 15, status: 'Active' },
    { id: 41, name: 'LIC Customer Service Centre', type: 'Utilities', icon: 'Building', description: 'Policy premium payment, claims & new policies', address: 'MG Road – Demo LIC Building', active_waiting: 11, avg_wait_mins: 12, status: 'Active' },
    { id: 42, name: 'BESCOM Electricity Service Centre', type: 'Utilities', icon: 'Building', description: 'Electricity bill payment & new meter connection', address: 'Indiranagar – Demo BESCOM Office', active_waiting: 19, avg_wait_mins: 20, status: 'Active' },
    { id: 43, name: 'Municipal Water & Tax Service Centre', type: 'Utilities', icon: 'Building', description: 'BWSSB water bill payment & meter connection', address: 'Koramangala – Demo Office', active_waiting: 13, avg_wait_mins: 14, status: 'Active' },
    { id: 44, name: 'Gas Utility & Booking Centre', type: 'Utilities', icon: 'Building', description: 'Domestic gas refill booking & new connection', address: 'Jayanagar – Demo Agency Desk', active_waiting: 9, avg_wait_mins: 10, status: 'Active' }
  ],

  services: [
    // SBI (Org 1)
    { id: 1, organization_id: 1, name: 'Cash Deposit', code: 'SBI-CASH-DEP', avg_service_time_mins: 5, status: 'Active' },
    { id: 2, organization_id: 1, name: 'Cash Withdrawal', code: 'SBI-CASH-WD', avg_service_time_mins: 5, status: 'Active' },
    { id: 3, organization_id: 1, name: 'Account Opening', code: 'SBI-ACC-NEW', avg_service_time_mins: 15, status: 'Active' },
    { id: 4, organization_id: 1, name: 'KYC Update', code: 'SBI-KYC', avg_service_time_mins: 8, status: 'Active' },
    { id: 5, organization_id: 1, name: 'Passbook Printing', code: 'SBI-PASSBOOK', avg_service_time_mins: 3, status: 'Active' },
    { id: 6, organization_id: 1, name: 'Cheque Deposit', code: 'SBI-CHEQUE', avg_service_time_mins: 4, status: 'Active' },

    // HDFC Bank (Org 2)
    { id: 7, organization_id: 2, name: 'Cash Deposit & Withdrawal', code: 'HDFC-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 8, organization_id: 2, name: 'KYC Update', code: 'HDFC-KYC', avg_service_time_mins: 8, status: 'Active' },
    { id: 9, organization_id: 2, name: 'Account Opening', code: 'HDFC-ACC', avg_service_time_mins: 15, status: 'Active' },
    { id: 10, organization_id: 2, name: 'Loan Enquiry', code: 'HDFC-LOAN', avg_service_time_mins: 12, status: 'Active' },
    { id: 11, organization_id: 2, name: 'Debit / Credit Card Services', code: 'HDFC-CARD', avg_service_time_mins: 7, status: 'Active' },

    // ICICI Bank (Org 3)
    { id: 12, organization_id: 3, name: 'Cash Deposit', code: 'ICICI-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 13, organization_id: 3, name: 'Statement & Passbook Desk', code: 'ICICI-STMT', avg_service_time_mins: 4, status: 'Active' },
    { id: 14, organization_id: 3, name: 'Loan & Mortgage Enquiry', code: 'ICICI-LOAN', avg_service_time_mins: 12, status: 'Active' },
    { id: 15, organization_id: 3, name: 'Foreign Exchange Desk', code: 'ICICI-FOREX', avg_service_time_mins: 15, status: 'Active' },

    // Axis Bank (Org 4)
    { id: 16, organization_id: 4, name: 'Cash Counter', code: 'AXIS-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 17, organization_id: 4, name: 'Cheque & Draft Services', code: 'AXIS-CHEQUE', avg_service_time_mins: 4, status: 'Active' },
    { id: 18, organization_id: 4, name: 'Account Opening', code: 'AXIS-ACC', avg_service_time_mins: 15, status: 'Active' },

    // Kotak Mahindra Bank (Org 5)
    { id: 19, organization_id: 5, name: 'General Counter & Enquiries', code: 'KOTAK-GEN', avg_service_time_mins: 8, status: 'Active' },
    { id: 20, organization_id: 5, name: 'Cash Withdrawal Desk', code: 'KOTAK-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 21, organization_id: 5, name: 'KYC Verification Desk', code: 'KOTAK-KYC', avg_service_time_mins: 8, status: 'Active' },
    { id: 22, organization_id: 5, name: 'Passbook Printing Desk', code: 'KOTAK-PASS', avg_service_time_mins: 3, status: 'Active' },
    { id: 23, organization_id: 5, name: 'Loan & Mortgage Desk', code: 'KOTAK-LOAN', avg_service_time_mins: 12, status: 'Active' },

    // Canara Bank (Org 6)
    { id: 24, organization_id: 6, name: 'Cash Deposit & Withdrawal', code: 'CANARA-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 25, organization_id: 6, name: 'Pension Counter', code: 'CANARA-PENS', avg_service_time_mins: 8, status: 'Active' },
    { id: 26, organization_id: 6, name: 'Passbook Printing Desk', code: 'CANARA-PASS', avg_service_time_mins: 3, status: 'Active' },
    { id: 27, organization_id: 6, name: 'Account Opening Desk', code: 'CANARA-ACC', avg_service_time_mins: 15, status: 'Active' },

    // Bank of Baroda (Org 7)
    { id: 28, organization_id: 7, name: 'Cash Counter', code: 'BOB-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 29, organization_id: 7, name: 'Cheque Deposit & Clearance', code: 'BOB-CHEQUE', avg_service_time_mins: 4, status: 'Active' },
    { id: 30, organization_id: 7, name: 'Account Services Desk', code: 'BOB-ACC', avg_service_time_mins: 12, status: 'Active' },
    { id: 31, organization_id: 7, name: 'Customer Support Desk', code: 'BOB-HELP', avg_service_time_mins: 6, status: 'Active' },

    // Union Bank of India (Org 8)
    { id: 32, organization_id: 8, name: 'Cash Deposit & Withdrawal', code: 'UNION-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 33, organization_id: 8, name: 'Passbook Update Desk', code: 'UNION-PASS', avg_service_time_mins: 3, status: 'Active' },
    { id: 34, organization_id: 8, name: 'Micro Finance & Loans', code: 'UNION-LOAN', avg_service_time_mins: 12, status: 'Active' },

    // Punjab National Bank (Org 9)
    { id: 35, organization_id: 9, name: 'Cash Counter', code: 'PNB-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 36, organization_id: 9, name: 'Senior Citizen Priority Counter', code: 'PNB-SENIOR', avg_service_time_mins: 6, status: 'Active' },
    { id: 37, organization_id: 9, name: 'Account Opening Desk', code: 'PNB-ACC', avg_service_time_mins: 15, status: 'Active' },

    // IDBI Bank (Org 10)
    { id: 38, organization_id: 10, name: 'Cash Deposit & Withdrawal', code: 'IDBI-CASH', avg_service_time_mins: 5, status: 'Active' },
    { id: 39, organization_id: 10, name: 'Wealth & Investment Enquiry', code: 'IDBI-WEALTH', avg_service_time_mins: 12, status: 'Active' },
    { id: 40, organization_id: 10, name: 'Debit & Credit Card Services', code: 'IDBI-CARD', avg_service_time_mins: 7, status: 'Active' },

    // Apollo Hospitals (Org 11)
    { id: 41, organization_id: 11, name: 'General Consultation OPD', code: 'APOLLO-OPD', avg_service_time_mins: 12, status: 'Active' },
    { id: 42, organization_id: 11, name: 'Cardiology Consultation', code: 'APOLLO-CARD', avg_service_time_mins: 15, status: 'Active' },
    { id: 43, organization_id: 11, name: 'Diagnostic Blood Test & Imaging', code: 'APOLLO-LAB', avg_service_time_mins: 8, status: 'Active' },
    { id: 44, organization_id: 11, name: 'Pharmacy Counter', code: 'APOLLO-PHARM', avg_service_time_mins: 5, status: 'Active' },
    { id: 45, organization_id: 11, name: 'Billing & TPA Insurance Desk', code: 'APOLLO-BILL', avg_service_time_mins: 10, status: 'Active' },

    // Manipal Hospitals (Org 12)
    { id: 46, organization_id: 12, name: 'OPD Registration & Token Desk', code: 'MANIPAL-REG', avg_service_time_mins: 5, status: 'Active' },
    { id: 47, organization_id: 12, name: 'Orthopedics OPD', code: 'MANIPAL-ORTHO', avg_service_time_mins: 12, status: 'Active' },
    { id: 48, organization_id: 12, name: 'Pediatrics OPD', code: 'MANIPAL-PED', avg_service_time_mins: 10, status: 'Active' },
    { id: 49, organization_id: 12, name: 'Central Diagnostic Lab', code: 'MANIPAL-LAB', avg_service_time_mins: 8, status: 'Active' },

    // Narayana Health (Org 13)
    { id: 50, organization_id: 13, name: 'Cardiac Sciences OPD', code: 'NH-CARD', avg_service_time_mins: 15, status: 'Active' },
    { id: 51, organization_id: 13, name: 'General Medicine OPD', code: 'NH-GEN', avg_service_time_mins: 10, status: 'Active' },
    { id: 52, organization_id: 13, name: 'Radiology & X-Ray', code: 'NH-RAD', avg_service_time_mins: 12, status: 'Active' },
    { id: 53, organization_id: 13, name: 'Outpatient Pharmacy', code: 'NH-PHARM', avg_service_time_mins: 5, status: 'Active' },

    // Fortis Hospital (Org 14)
    { id: 54, organization_id: 14, name: 'General OPD Consultation', code: 'FORTIS-GEN', avg_service_time_mins: 10, status: 'Active' },
    { id: 55, organization_id: 14, name: 'Dermatology OPD', code: 'FORTIS-DERM', avg_service_time_mins: 12, status: 'Active' },
    { id: 56, organization_id: 14, name: 'Oncology OPD', code: 'FORTIS-ONCO', avg_service_time_mins: 15, status: 'Active' },

    // Aster CMI Hospital (Org 15)
    { id: 57, organization_id: 15, name: 'Specialty OPD Registration', code: 'ASTER-REG', avg_service_time_mins: 5, status: 'Active' },
    { id: 58, organization_id: 15, name: 'Cardiology OPD', code: 'ASTER-CARD', avg_service_time_mins: 15, status: 'Active' },
    { id: 59, organization_id: 15, name: 'Pediatrics & Child Care', code: 'ASTER-PED', avg_service_time_mins: 10, status: 'Active' },

    // Columbia Asia Hospital (Org 16)
    { id: 60, organization_id: 16, name: 'General Outpatient OPD', code: 'COLUMBIA-OPD', avg_service_time_mins: 10, status: 'Active' },
    { id: 61, organization_id: 16, name: 'Laboratory & Blood Test', code: 'COLUMBIA-LAB', avg_service_time_mins: 8, status: 'Active' },

    // Kauvery Hospital (Org 17)
    { id: 62, organization_id: 17, name: 'General Medicine OPD', code: 'KAUVERY-GEN', avg_service_time_mins: 10, status: 'Active' },
    { id: 63, organization_id: 17, name: 'Orthopedics & Trauma OPD', code: 'KAUVERY-ORTHO', avg_service_time_mins: 12, status: 'Active' },

    // St. John's Medical College Hospital (Org 18)
    { id: 64, organization_id: 18, name: 'General OPD Registration', code: 'STJOHNS-REG', avg_service_time_mins: 5, status: 'Active' },
    { id: 65, organization_id: 18, name: 'Specialty OPD Consultation', code: 'STJOHNS-OPD', avg_service_time_mins: 12, status: 'Active' },
    { id: 66, organization_id: 18, name: 'Central Diagnostics Lab', code: 'STJOHNS-LAB', avg_service_time_mins: 8, status: 'Active' },

    // Ramaiah Memorial Hospital (Org 19)
    { id: 67, organization_id: 19, name: 'OPD Consultation & Registration', code: 'RAMAIAH-OPD', avg_service_time_mins: 10, status: 'Active' },
    { id: 68, organization_id: 19, name: 'Cardiology OPD', code: 'RAMAIAH-CARD', avg_service_time_mins: 15, status: 'Active' },

    // Bangalore Baptist Hospital (Org 20)
    { id: 69, organization_id: 20, name: 'General Medicine OPD', code: 'BAPTIST-GEN', avg_service_time_mins: 10, status: 'Active' },
    { id: 70, organization_id: 20, name: 'Pediatrics OPD', code: 'BAPTIST-PED', avg_service_time_mins: 10, status: 'Active' },

    // Regional Transport Office - RTO (Org 21)
    { id: 71, organization_id: 21, name: 'Driving Licence (LL & DL)', code: 'RTO-DL', avg_service_time_mins: 10, status: 'Active' },
    { id: 72, organization_id: 21, name: 'Learner Licence Computer Test', code: 'RTO-LL', avg_service_time_mins: 8, status: 'Active' },
    { id: 73, organization_id: 21, name: 'Vehicle Registration (RC)', code: 'RTO-RC', avg_service_time_mins: 12, status: 'Active' },
    { id: 74, organization_id: 21, name: 'Licence Renewal & Address Change', code: 'RTO-RENEW', avg_service_time_mins: 10, status: 'Active' },
    { id: 75, organization_id: 21, name: 'Vehicle Fitness Inspection', code: 'RTO-FIT', avg_service_time_mins: 15, status: 'Active' },

    // Passport Seva Kendra (Org 22)
    { id: 76, organization_id: 22, name: 'Fresh Passport Application', code: 'PASS-NEW', avg_service_time_mins: 10, status: 'Active' },
    { id: 77, organization_id: 22, name: 'Passport Renewal & Reissue', code: 'PASS-RENEW', avg_service_time_mins: 10, status: 'Active' },
    { id: 78, organization_id: 22, name: 'Document Verification Counter', code: 'PASS-VERIF', avg_service_time_mins: 8, status: 'Active' },
    { id: 79, organization_id: 22, name: 'Enquiry & Tatkaal Desk', code: 'PASS-TATKAAL', avg_service_time_mins: 12, status: 'Active' },

    // Aadhaar Seva Kendra (Org 23)
    { id: 80, organization_id: 23, name: 'New Aadhaar Enrollment', code: 'UIDAI-NEW', avg_service_time_mins: 12, status: 'Active' },
    { id: 81, organization_id: 23, name: 'Mobile Number & Email Update', code: 'UIDAI-MOB', avg_service_time_mins: 6, status: 'Active' },
    { id: 82, organization_id: 23, name: 'Address Update Counter', code: 'UIDAI-ADDR', avg_service_time_mins: 8, status: 'Active' },
    { id: 83, organization_id: 23, name: 'Biometric Update (Photo/Fingerprint)', code: 'UIDAI-BIO', avg_service_time_mins: 10, status: 'Active' },

    // Bangalore One (Org 24)
    { id: 84, organization_id: 24, name: 'Utility Bill Payment Counter', code: 'BONE-BILL', avg_service_time_mins: 5, status: 'Active' },
    { id: 85, organization_id: 24, name: 'Birth & Death Certificate Counter', code: 'BONE-CERT', avg_service_time_mins: 8, status: 'Active' },

    // Karnataka One (Org 25)
    { id: 86, organization_id: 25, name: 'State Certificate Services', code: 'KONE-CERT', avg_service_time_mins: 8, status: 'Active' },
    { id: 87, organization_id: 25, name: 'RTC Land Mutation Extract', code: 'KONE-RTC', avg_service_time_mins: 10, status: 'Active' },

    // BBMP Citizen Service (Org 26)
    { id: 88, organization_id: 26, name: 'Property Tax Payment Counter', code: 'BBMP-TAX', avg_service_time_mins: 8, status: 'Active' },
    { id: 89, organization_id: 26, name: 'Khata Registration & Transfer Desk', code: 'BBMP-KHATA', avg_service_time_mins: 15, status: 'Active' },

    // Revenue Department (Org 27)
    { id: 90, organization_id: 27, name: 'RTC & Land Records Counter', code: 'REV-RTC', avg_service_time_mins: 10, status: 'Active' },
    { id: 91, organization_id: 27, name: 'Income & Caste Certificate Desk', code: 'REV-CASTE', avg_service_time_mins: 10, status: 'Active' },

    // Municipal Corporation (Org 28)
    { id: 92, organization_id: 28, name: 'Building Plan & Civic Permits', code: 'MUNI-PERMIT', avg_service_time_mins: 15, status: 'Active' },
    { id: 93, organization_id: 28, name: 'Trade Licence Renewal Desk', code: 'MUNI-TRADE', avg_service_time_mins: 10, status: 'Active' },

    // Garden City University (Org 29)
    { id: 94, organization_id: 29, name: 'General Counter & Enquiries', code: 'GCU-GEN', avg_service_time_mins: 8, status: 'Active' },
    { id: 95, organization_id: 29, name: 'Admissions & Fee Payment Counter', code: 'GCU-ADM', avg_service_time_mins: 12, status: 'Active' },
    { id: 96, organization_id: 29, name: 'Examination & Hall Ticket Desk', code: 'GCU-EXAM', avg_service_time_mins: 6, status: 'Active' },

    // Bangalore University (Org 30)
    { id: 97, organization_id: 30, name: 'Degree Certificate Counter', code: 'BU-DEGREE', avg_service_time_mins: 10, status: 'Active' },
    { id: 98, organization_id: 30, name: 'Migration Certificate Desk', code: 'BU-MIG', avg_service_time_mins: 8, status: 'Active' },

    // Bengaluru City University (Org 31)
    { id: 99, organization_id: 31, name: 'Student Admission & Eligibility', code: 'BCU-ADM', avg_service_time_mins: 10, status: 'Active' },
    { id: 100, organization_id: 31, name: 'Examination & Hall Ticket Counter', code: 'BCU-EXAM', avg_service_time_mins: 6, status: 'Active' },

    // University Examination Office (Org 32)
    { id: 101, organization_id: 32, name: 'Hall Ticket Distribution Counter', code: 'EXAM-HALL', avg_service_time_mins: 5, status: 'Active' },
    { id: 102, organization_id: 32, name: 'Answer Script Revaluation Desk', code: 'EXAM-REVAL', avg_service_time_mins: 10, status: 'Active' },

    // College Admissions Office (Org 33)
    { id: 103, organization_id: 33, name: 'Application Form Submission', code: 'ADM-SUB', avg_service_time_mins: 8, status: 'Active' },
    { id: 104, organization_id: 33, name: 'Original Document Verification Counter', code: 'ADM-VERIF', avg_service_time_mins: 12, status: 'Active' },

    // Student Service Centre (Org 34)
    { id: 105, organization_id: 34, name: 'Student ID Card & Bus Pass Counter', code: 'STU-PASS', avg_service_time_mins: 6, status: 'Active' },
    { id: 106, organization_id: 34, name: 'Transcript Request Desk', code: 'STU-TRANS', avg_service_time_mins: 10, status: 'Active' },

    // Indian Railways (Org 35)
    { id: 107, organization_id: 35, name: 'Passenger Ticket Booking', code: 'RAIL-BOOK', avg_service_time_mins: 5, status: 'Active' },
    { id: 108, organization_id: 35, name: 'Ticket Cancellation & Refund', code: 'RAIL-CANCEL', avg_service_time_mins: 5, status: 'Active' },
    { id: 109, organization_id: 35, name: 'Tatkaal Reservation Counter', code: 'RAIL-TATKAAL', avg_service_time_mins: 8, status: 'Active' },

    // Railway Enquiry (Org 36)
    { id: 110, organization_id: 36, name: 'Train Running Status Enquiry', code: 'RAIL-ENQ', avg_service_time_mins: 4, status: 'Active' },
    { id: 111, organization_id: 36, name: 'Platform Ticket Counter', code: 'RAIL-PLAT', avg_service_time_mins: 3, status: 'Active' },

    // KSRTC Bus Centre (Org 37)
    { id: 112, organization_id: 37, name: 'Long Distance Bus Ticket Booking', code: 'KSRTC-BOOK', avg_service_time_mins: 5, status: 'Active' },
    { id: 113, organization_id: 37, name: 'Ticket Cancellation & Refund Desk', code: 'KSRTC-CANCEL', avg_service_time_mins: 5, status: 'Active' },

    // BMTC Pass Centre (Org 38)
    { id: 114, organization_id: 38, name: 'Monthly Commuter Pass Counter', code: 'BMTC-PASS', avg_service_time_mins: 6, status: 'Active' },
    { id: 115, organization_id: 38, name: 'Student Concession Bus Pass Desk', code: 'BMTC-STU', avg_service_time_mins: 8, status: 'Active' },

    // RTO Commercial Fleet (Org 39)
    { id: 116, organization_id: 39, name: 'Commercial Vehicle Permit Counter', code: 'RTO-PERMIT', avg_service_time_mins: 12, status: 'Active' },

    // India Post (Org 40)
    { id: 117, organization_id: 40, name: 'Speed Post & Registered Post', code: 'POST-SPEED', avg_service_time_mins: 5, status: 'Active' },
    { id: 118, organization_id: 40, name: 'Parcel Booking & Logistics', code: 'POST-PARCEL', avg_service_time_mins: 7, status: 'Active' },

    // LIC Customer Service (Org 41)
    { id: 119, organization_id: 41, name: 'New Policy Application Counter', code: 'LIC-NEW', avg_service_time_mins: 12, status: 'Active' },
    { id: 120, organization_id: 41, name: 'Premium Payment Desk', code: 'LIC-PAY', avg_service_time_mins: 5, status: 'Active' },

    // BESCOM Electricity (Org 42)
    { id: 121, organization_id: 42, name: 'Electricity Bill Payment Counter', code: 'BESCOM-BILL', avg_service_time_mins: 5, status: 'Active' },
    { id: 122, organization_id: 42, name: 'New Meter Connection Application', code: 'BESCOM-NEW', avg_service_time_mins: 15, status: 'Active' },

    // Municipal Water & Tax (Org 43)
    { id: 123, organization_id: 43, name: 'BWSSB Water Bill Payment Counter', code: 'WATER-BILL', avg_service_time_mins: 5, status: 'Active' },
    { id: 124, organization_id: 43, name: 'New Water Connection Application', code: 'WATER-NEW', avg_service_time_mins: 15, status: 'Active' },

    // Gas Utility (Org 44)
    { id: 125, organization_id: 44, name: 'Domestic Gas Refill Booking Counter', code: 'GAS-REFILL', avg_service_time_mins: 5, status: 'Active' },
    { id: 126, organization_id: 44, name: 'New Connection Application Desk', code: 'GAS-NEW', avg_service_time_mins: 12, status: 'Active' }
  ],

  queues: [
    { id: 101, service_id: 1, queue_name: 'SBI Cash Deposit Queue', status: 'Active', max_daily_capacity: 100, current_token_number: 14, total_issued: 25, avg_wait_time: 15 },
    { id: 102, service_id: 41, queue_name: 'Apollo General OPD Counter', status: 'Active', max_daily_capacity: 150, current_token_number: 32, total_issued: 45, avg_wait_time: 8 },
    { id: 103, service_id: 71, queue_name: 'RTO DL Verification Counter A', status: 'Active', max_daily_capacity: 200, current_token_number: 88, total_issued: 110, avg_wait_time: 6 },
    { id: 104, service_id: 77, queue_name: 'Passport Counter 4', status: 'Paused', max_daily_capacity: 80, current_token_number: 19, total_issued: 22, avg_wait_time: 12 },
    { id: 105, service_id: 107, queue_name: 'Railway Counter 2', status: 'Active', max_daily_capacity: 120, current_token_number: 40, total_issued: 55, avg_wait_time: 10 }
  ],

  tokens: [
    { id: 501, token_number: 'SBI-CASH-1014', booking_id: 901, user_id: 3, queue_id: 101, user_name: 'Alex Johnson', service_name: 'Cash Deposit', organization_name: 'State Bank of India (SBI)', status: 'Serving', position: 1, est_wait_time_mins: 0, created_at: new Date().toISOString() },
    { id: 502, token_number: 'SBI-CASH-1015', booking_id: 902, user_id: 3, queue_id: 101, user_name: 'Alex Johnson', service_name: 'Cash Deposit', organization_name: 'State Bank of India (SBI)', status: 'Waiting', position: 1, est_wait_time_mins: 12, created_at: new Date().toISOString() }
  ],

  bookings: [
    { id: 901, user_id: 3, service_id: 1, organization_id: 1, organization_name: 'State Bank of India (SBI)', service_name: 'Cash Deposit', booking_date: new Date().toISOString().split('T')[0], time_slot: '09:30 AM', status: 'Active', token_number: 'SBI-CASH-1014', created_at: new Date().toISOString() },
    { id: 902, user_id: 3, service_id: 1, organization_id: 1, organization_name: 'State Bank of India (SBI)', service_name: 'Cash Deposit', booking_date: new Date().toISOString().split('T')[0], time_slot: '10:00 AM', status: 'Active', token_number: 'SBI-CASH-1015', created_at: new Date().toISOString() }
  ],

  notifications: [
    { id: 1, user_id: 3, title: 'Token Turn Approaching', message: 'Your token SBI-CASH-1015 is next in line at State Bank of India. Please proceed to Counter 2.', type: 'alert', is_read: 0, created_at: new Date(Date.now() - 300000).toISOString() },
    { id: 2, user_id: 3, title: 'Booking Confirmed', message: 'Your queue ticket for Cash Deposit at SBI has been successfully issued.', type: 'info', is_read: 1, created_at: new Date(Date.now() - 7200000).toISOString() }
  ],

  activity_logs: [
    { id: 1, user_id: 1, user_name: 'System Admin', action: 'Queue Paused', details: 'Paused queue #104 Passport Counter 4', ip_address: '127.0.0.1', created_at: new Date(Date.now() - 1800000).toISOString() }
  ]
};

let pool = null;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'udqms_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
} catch (e) {
  console.log('MySQL connection pool creation note: Using fallback data engine.');
}

module.exports = {
  pool,
  memoryDb
};
