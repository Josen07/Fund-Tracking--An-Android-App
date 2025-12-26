
import React, { useState, useMemo } from 'react';
import { Member, Payment } from '../types';
import { FileDown, CheckCircle, AlertCircle, PieChart, TrendingUp, DollarSign } from 'lucide-react';
import { generateMonthlyReportPDF } from '../services/pdfGenerator';

interface ReportsProps {
  members: Member[];
  payments: Payment[];
}

const Reports: React.FC<ReportsProps> = ({ members, payments }) => {
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().toISOString().slice(0, 7));

  const reportData = useMemo(() => {
    const monthlyPayments = payments.filter(p => p.month === selectedMonth && p.status === 'paid');
    const paidMembers = members.filter(m => monthlyPayments.some(p => p.memberId === m.id));
    const unpaidMembers = members.filter(m => !monthlyPayments.some(p => p.memberId === m.id));

    const totalCollected = paidMembers.reduce((sum, m) => sum + m.monthlyAmount, 0);
    const totalPending = unpaidMembers.reduce((sum, m) => sum + m.monthlyAmount, 0);

    return {
      paidMembers,
      unpaidMembers,
      totalCollected,
      totalPending,
      participationRate: members.length > 0 ? (paidMembers.length / members.length) * 100 : 0
    };
  }, [members, payments, selectedMonth]);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Monthly Analytics</h2>
          <p className="text-gray-500 dark:text-slate-400">Summarized insights for financial planning.</p>
        </div>
        <div className="flex space-x-2">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={() => generateMonthlyReportPDF(selectedMonth, members, payments)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl flex items-center space-x-2 transition-all font-semibold shadow-lg shadow-indigo-100 dark:shadow-none"
          >
            <FileDown className="w-5 h-5" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ReportCard icon={<TrendingUp />} label="Collected" value={`$${reportData.totalCollected.toLocaleString()}`} sub={`${reportData.participationRate.toFixed(0)}% participation`} color="emerald" />
        <ReportCard icon={<DollarSign />} label="Pending" value={`$${reportData.totalPending.toLocaleString()}`} sub={`${reportData.unpaidMembers.length} members left`} color="rose" />
        <ReportCard icon={<PieChart />} label="Monthly Potential" value={`$${(reportData.totalCollected + reportData.totalPending).toLocaleString()}`} sub="100% target" color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 overflow-hidden shadow-sm transition-colors">
          <div className="px-6 py-4 bg-emerald-50/50 dark:bg-emerald-900/10 border-b border-emerald-100 dark:border-emerald-900/20 flex items-center justify-between">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center"><CheckCircle className="w-5 h-5 mr-2" /> Paid Members</h4>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-500 px-2 py-1 bg-white dark:bg-slate-800 rounded-lg">{reportData.paidMembers.length}</span>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-slate-700/50 max-h-[400px] overflow-y-auto">
            {reportData.paidMembers.map(m => (
              <div key={m.id} className="px-6 py-3.5 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-slate-700/30">
                <span className="text-gray-700 dark:text-slate-300 font-medium">{m.name}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">${m.monthlyAmount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 overflow-hidden shadow-sm transition-colors">
          <div className="px-6 py-4 bg-rose-50/50 dark:bg-rose-900/10 border-b border-rose-100 dark:border-rose-900/20 flex items-center justify-between">
            <h4 className="font-bold text-rose-800 dark:text-rose-400 flex items-center"><AlertCircle className="w-5 h-5 mr-2" /> Pending Dues</h4>
            <span className="text-xs font-bold text-rose-600 dark:text-rose-500 px-2 py-1 bg-white dark:bg-slate-800 rounded-lg">{reportData.unpaidMembers.length}</span>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-slate-700/50 max-h-[400px] overflow-y-auto">
            {reportData.unpaidMembers.map(m => (
              <div key={m.id} className="px-6 py-3.5 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-slate-700/30">
                <span className="text-gray-700 dark:text-slate-300 font-medium">{m.name}</span>
                <span className="text-rose-500 font-bold">${m.monthlyAmount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReportCard = ({ icon, label, value, sub, color }: any) => {
  const colors: any = {
    emerald: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20",
    rose: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20",
    indigo: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
  };
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm transition-all hover:translate-y-[-2px]">
      <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${colors[color]}`}>{React.cloneElement(icon, { className: "w-5 h-5" })}</div>
      <p className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">{label}</p>
      <p className="text-3xl font-black text-gray-900 dark:text-white mt-1">{value}</p>
      <p className="text-xs font-semibold text-gray-500 dark:text-slate-400 mt-2 flex items-center opacity-70 italic">{sub}</p>
    </div>
  );
};

export default Reports;
