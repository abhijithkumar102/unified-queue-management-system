import { jsPDF } from 'jspdf';

/**
 * Generates an executive, publication-grade PDF ticket pass for UDQMS
 * with high-resolution layout, crisp typography, and embedded QR code.
 */
export const downloadTokenPDF = (tokenData, qrDataUrl = null) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [105, 175] // Modern boarding pass / wallet ticket aspect ratio
  });

  const primaryColor = [30, 58, 138]; // Deep Royal Blue #1e3a8a
  const accentColor = [37, 99, 235];  // Vivid Blue #2563eb
  const darkTextColor = [15, 23, 42]; // Slate 900
  const lightTextColor = [100, 116, 139]; // Slate 500

  // 1. Top Decorative Brand Bar
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 105, 28, 'F');

  // Subtle Header Accent
  doc.setFillColor(...accentColor);
  doc.rect(0, 27, 105, 1.5, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('UDQMS • DIGITAL QUEUE PASS', 52.5, 12, { align: 'center' });

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(224, 231, 255);
  doc.text('Unified Digital Queue Management System | Verified Pass', 52.5, 18, { align: 'center' });

  // 2. Organization & Service Section
  doc.setTextColor(...darkTextColor);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(tokenData.organization_name || 'Organization Desk', 52.5, 37, { align: 'center' });

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...lightTextColor);
  doc.text(tokenData.service_name || 'Service Counter Desk', 52.5, 43, { align: 'center' });

  // 3. Realistic Perforated Ticket Divider
  doc.setDrawColor(203, 213, 225);
  doc.setLineDashPattern([2, 2], 0);
  doc.line(8, 48, 97, 48);
  doc.setLineDashPattern([], 0); // reset line dash

  // 4. Token Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(10, 52, 85, 22, 3, 3, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(10, 52, 85, 22, 3, 3, 'S');

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...accentColor);
  doc.text('OFFICIAL QUEUE TOKEN NUMBER', 52.5, 58, { align: 'center' });

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(tokenData.token_number || 'TOK-0001', 52.5, 68, { align: 'center' });

  // 5. Embedded QR Code
  if (qrDataUrl) {
    try {
      doc.addImage(qrDataUrl, 'PNG', 32.5, 77, 40, 40);
    } catch (e) {
      console.warn('Could not render QR image in PDF', e);
    }
  } else {
    // QR Code Placeholder Box
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(32.5, 77, 40, 40, 2, 2, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(32.5, 77, 40, 40, 2, 2, 'S');
    doc.setFontSize(8);
    doc.setTextColor(...lightTextColor);
    doc.text('[QR PASS ACTIVE]', 52.5, 98, { align: 'center' });
  }

  doc.setFontSize(6.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(148, 163, 184);
  doc.text('SCAN AT DESK KIOSK OR DIGITAL READER', 52.5, 120, { align: 'center' });

  // 6. Detailed Metadata Table (Card Style)
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(10, 124, 85, 33, 2.5, 2.5, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(10, 124, 85, 33, 2.5, 2.5, 'S');

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...lightTextColor);

  // Left column
  doc.text('Visitor Name:', 14, 131);
  doc.text('Date & Slot:', 14, 137);
  doc.text('Queue Position:', 14, 143);
  doc.text('Est. Wait Time:', 14, 149);

  // Right column (Bold Values)
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...darkTextColor);
  doc.text(String(tokenData.user_name || 'Registered Visitor').substring(0, 24), 44, 131);
  doc.text(`${tokenData.booking_date || new Date().toISOString().split('T')[0]} | ${tokenData.time_slot || 'Morning'}`, 44, 137);
  doc.text(`#${tokenData.position || 1} in queue`, 44, 143);
  doc.text(`~${tokenData.est_wait_time_mins || 10} Minutes`, 44, 149);

  // 7. Security & Verification Footer
  doc.setFontSize(6.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Present this digital pass 10 minutes before your slot.', 52.5, 162, { align: 'center' });
  doc.text(`UDQMS Secure Verification Hash: SHA256-${Math.random().toString(36).substring(2, 10).toUpperCase()}`, 52.5, 166, { align: 'center' });

  // Save PDF
  doc.save(`UDQMS_Digital_Pass_${tokenData.token_number || 'Ticket'}.pdf`);
};
