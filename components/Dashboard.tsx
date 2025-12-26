
import React, { useMemo } from 'react';
import { Member, Payment } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Users, DollarSign, Clock, TrendingUp } from 'lucide-react';

interface DashboardProps {
  members: Member[];
  payments: Payment[];
}

const Dashboard: React.FC<DashboardProps> = ({ members, payments }) => {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const stats = useMemo(() => {
    const totalMembers = members.length;
    const monthlyPayments = payments.filter(p => p.month === currentMonth && p.status === 'paid');
    
    const collected = monthlyPayments.reduce((sum, p) => {
      const m = members.find(mem => mem.id === p.memberId);
      return sum + (m?.monthlyAmount || 0);
    }, 0);

    const totalPossible = members.reduce((sum, m) => sum + m.monthlyAmount, 0);
    const pending = totalPossible - collected;
    const efficiency = totalPossible > 0 ? (collected / totalPossible) * 100 : 0;

    return { totalMembers, collected, pending, efficiency };
  }, [members, payments, currentMonth]);

  const chartData = useMemo(() => {
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const mStr = d.toISOString().slice(0, 7);
      const mName = d.toLocaleString('default', { month: 'short' });
      
      const monthlyTotal = payments
        .filter(p => p.month === mStr && p.status === 'paid')
        .reduce((sum, p) => {
          const m = members.find(mem => mem.id === p.memberId);
          return sum + (m?.monthlyAmount || 0);
        }, 0);
      
      data.push({ name: mName, amount: monthlyTotal });
    }
    return data;
  }, [members, payments]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <header>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
        <p className="text-gray-500 dark:text-slate-400">Real-time tracking of community funds.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users />} title="Total Members" value={stats.totalMembers} color="blue" />
        <StatCard icon={<DollarSign />} title="Collected" value={`$${stats.collected.toLocaleString()}`} color="emerald" />
        <StatCard icon={<Clock />} title="Pending Dues" value={`$${stats.pending.toLocaleString()}`} color="orange" />
        <StatCard icon={<TrendingUp />} title="Efficiency" value={`${stats.efficiency.toFixed(1)}%`} color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Collections History</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:opacity-10" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{fill: 'rgba(79, 70, 229, 0.05)'}}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    backgroundColor: '#1e293b',
                    color: '#fff'
                  }}
                  itemStyle={{color: '#818cf8'}}
                />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#4f46e5' : '#818cf8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Monthly Target</h3>
          <div className="space-y-5">
            <SummaryRow label="Target Amount" value={`$${(stats.collected + stats.pending).toLocaleString()}`} />
            <SummaryRow label="Paid Count" value={payments.filter(p => p.month === currentMonth && p.status === 'paid').length} />
            <SummaryRow label="Avg contribution" value={`$${members.length > 0 ? (stats.collected / members.length).toFixed(0) : 0}`} />
            
            <div className="pt-4">
              <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-3">
                <div 
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-indigo-600/30" 
                  style={{ width: `${stats.efficiency}%` }}
                ></div>
              </div>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-3 font-bold text-right uppercase tracking-wider">
                {stats.efficiency.toFixed(0)}% Achieved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }: any) => {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
  };
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-start space-x-4 transition-all hover:scale-[1.02]">
      <div className={`p-3 rounded-xl ${colors[color]}`}>{React.cloneElement(icon, { className: "w-6 h-6" })}</div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
      </div>
    </div>
  );
};

const SummaryRow = ({ label, value }: any) => (
  <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-slate-700/50">
    <span className="text-gray-500 dark:text-slate-400 text-sm">{label}</span>
    <span className="font-bold text-gray-900 dark:text-white">{value}</span>
  </div>
);

export default Dashboard;
