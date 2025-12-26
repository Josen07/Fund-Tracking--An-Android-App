

import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Member, Payment } from '../types';

// Fix: Removed problematic module augmentation for 'jspdf' that caused "module not found" errors.
// Using type casting to 'any' on the jsPDF instance to access the autoTable plugin.

export const generateMonthlyReportPDF = (
  month: string,
  members: Member[],
  payments: Payment[]
) => {
  const doc = new jsPDF();
  const [year, monthNum] = month.split('-');
  const monthName = new Date(parseInt(year), parseInt(monthNum) - 1).toLocaleString('default', { month: 'long' });

  // Header
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 40);
  doc.text(`Community Fund Report: ${monthName} ${year}`, 14, 22);

  // Summary Stats
  const monthlyPayments = payments.filter(p => p.month === month && p.status === 'paid');
  const paidCount = monthlyPayments.length;
  const totalDue = members.reduce((sum, m) => sum + m.monthlyAmount, 0);
  const totalCollected = monthlyPayments.reduce((sum, p) => {
    const member = members.find(m => m.id === p.memberId);
    return sum + (member?.monthlyAmount || 0);
  }, 0);

  doc.setFontSize(12);
  doc.text(`Total Members: ${members.length}`, 14, 35);
  doc.text(`Payments Received: ${paidCount}`, 14, 42);
  doc.text(`Pending Dues: ${members.length - paidCount}`, 14, 49);
  doc.text(`Total Collected: $${totalCollected.toLocaleString()}`, 14, 56);
  doc.text(`Total Target: $${totalDue.toLocaleString()}`, 14, 63);

  // Table Data
  const tableData = members.map(m => {
    const payment = payments.find(p => p.memberId === m.id && p.month === month);
    const isPaid = payment?.status === 'paid';
    return [
      m.name,
      m.contact || 'N/A',
      `$${m.monthlyAmount}`,
      isPaid ? 'PAID' : 'UNPAID',
      isPaid ? new Date(payment.paymentDate!).toLocaleDateString() : '-'
    ];
  });

  // Fix: Cast doc to any to use autoTable without requiring module augmentation which was failing to find 'jspdf'
  (doc as any).autoTable({
    startY: 75,
    head: [['Member Name', 'Contact', 'Due Amount', 'Status', 'Payment Date']],
    body: tableData,
    headStyles: { fillColor: [79, 70, 229] }, // Indigo-600
    alternateRowStyles: { fillColor: [249, 250, 251] },
  });

  doc.save(`Community_Fund_Report_${month}.pdf`);
};
