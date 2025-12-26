
import React, { useState } from 'react';
import { Member, Payment } from '../types';
import { Calendar, Check, X, Search } from 'lucide-react';

interface PaymentsProps {
  members: Member[];
  payments: Payment[];
  togglePayment: (memberId: string, month: string) => void;
}

const Payments: React.FC<PaymentsProps> = ({ members, payments, togglePayment }) => {
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = members.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const getStatus = (memberId: string) => payments.find(p => p.memberId === memberId && p.month === selectedMonth)?.status === 'paid';

  return (
    <div className="space-y-6 animate-fadeIn">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Records</h2>
          <p className="text-gray-500 dark:text-slate-400">Track contributions for each month.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm transition-colors">
          <Calendar className="w-5 h-5 text-gray-400" />
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="focus:outline-none font-bold bg-transparent dark:text-white"
          />
        </div>
      </header>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center transition-colors">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Find a member..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMembers.map(member => {
          const isPaid = getStatus(member.id);
          return (
            <button 
              key={member.id}
              onClick={() => togglePayment(member.id, selectedMonth)}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 relative group overflow-hidden ${
                isPaid 
                  ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30' 
                  : 'bg-white dark:bg-slate-800 border-gray-100 dark:border-slate-700 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{member.name}</h4>
                  <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-1">${member.monthlyAmount}</p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isPaid ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-gray-100 dark:bg-slate-700 text-gray-300 dark:text-slate-500 group-hover:bg-indigo-600 group-hover:text-white'
                }`}>
                  {isPaid ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase tracking-widest ${isPaid ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-slate-500'}`}>
                  {isPaid ? 'Payment Confirmed' : 'Payment Pending'}
                </span>
                <span className="text-[10px] font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                  Update
                </span>
              </div>
              
              {isPaid && (
                <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Payments;
