'use client';
import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Clock, 
  Plus, 
  Trash2, 
  Edit2,
  X,
  Save,
  BarChart3,
  PieChart,
  Calendar,
  ArrowLeft
} from 'lucide-react';
import {
  AreaChart,
  Area,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useRouter } from 'next/navigation';

export default function AnalyticsPage() {
  const router = useRouter();
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [expenses, setExpenses] = useState([
    { id: 1, category: 'Electricity Bill', amount: 8500, date: '2026-01-15', description: 'Monthly electricity' },
    { id: 2, category: 'Trainer Salary', amount: 35000, date: '2026-01-10', description: 'Head trainer salary' },
    { id: 3, category: 'Equipment Maintenance', amount: 12000, date: '2026-01-20', description: 'Treadmill repair' },
    { id: 4, category: 'Rent', amount: 40000, date: '2026-01-01', description: 'Monthly rent' },
    { id: 5, category: 'Water Bill', amount: 2500, date: '2026-01-15', description: 'Monthly water' },
    { id: 6, category: 'Cleaning Supplies', amount: 3000, date: '2026-01-12', description: 'Cleaning materials' },
  ]);

  const [newExpense, setNewExpense] = useState({
    category: '',
    amount: '',
    date: '',
    description: ''
  });

  const expenseCategories = [
    'Rent',
    'Electricity Bill',
    'Water Bill',
    'Trainer Salary',
    'Equipment Maintenance',
    'Cleaning Supplies',
    'Marketing',
    'Insurance',
    'Supplements Stock',
    'Other'
  ];

  const totalCollected = 185000;
  const pendingPayments = 12500;
  const totalRevenue = totalCollected + pendingPayments;
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const netProfit = totalCollected - totalExpenses;
  const profitMargin = ((netProfit / totalCollected) * 100).toFixed(1);

  const monthlyData = [
    { month: 'Jul', revenue: 165000, expenses: 95000, profit: 70000 },
    { month: 'Aug', revenue: 172000, expenses: 98000, profit: 74000 },
    { month: 'Sep', revenue: 168000, expenses: 92000, profit: 76000 },
    { month: 'Oct', revenue: 178000, expenses: 101000, profit: 77000 },
    { month: 'Nov', revenue: 182000, expenses: 97000, profit: 85000 },
    { month: 'Dec', revenue: 175000, expenses: 105000, profit: 70000 },
    { month: 'Jan', revenue: totalRevenue, expenses: totalExpenses, profit: netProfit },
  ];

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const pieChartData = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({
      name,
      value
    }));

  // MUI X Inspired Color Palette
  const COLORS = ['#0288d1', '#ed6c02', '#9c27b0', '#2e7d32', '#d32f2f', '#00bcd4', '#ff9800', '#673ab7'];

  const categoryColors = {
    'Rent': '#0288d1',
    'Electricity Bill': '#ed6c02',
    'Water Bill': '#03a9f4',
    'Trainer Salary': '#9c27b0',
    'Equipment Maintenance': '#ff9800',
    'Cleaning Supplies': '#2e7d32',
    'Marketing': '#e91e63',
    'Insurance': '#673ab7',
    'Supplements Stock': '#00bcd4',
    'Other': '#757575'
  };

  const handleAddExpense = () => {
    if (newExpense.category && newExpense.amount && newExpense.date) {
      if (editingExpense) {
        setExpenses(expenses.map(exp => 
          exp.id === editingExpense.id 
            ? { ...editingExpense, ...newExpense, amount: parseFloat(newExpense.amount) }
            : exp
        ));
        setEditingExpense(null);
      } else {
        setExpenses([
          ...expenses,
          {
            id: Date.now(),
            category: newExpense.category,
            amount: parseFloat(newExpense.amount),
            date: newExpense.date,
            description: newExpense.description
          }
        ]);
      }
      setNewExpense({ category: '', amount: '', date: '', description: '' });
      setShowExpenseModal(false);
    }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setNewExpense({
      category: expense.category,
      amount: expense.amount.toString(),
      date: expense.date,
      description: expense.description
    });
    setShowExpenseModal(true);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const closeModal = () => {
    setShowExpenseModal(false);
    setEditingExpense(null);
    setNewExpense({ category: '', amount: '', date: '', description: '' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-gray-100">
          <p className="font-bold text-gray-800 mb-2 border-b pb-1">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 py-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <p className="text-sm font-medium text-gray-600">
                {entry.name}: <span className="text-gray-900">₹{(entry.value / 1000).toFixed(1)}K</span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">

        {/* BACK BUTTON & HEADER */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-4 transition-all group"
          >
            <div className="p-2 rounded-lg bg-white shadow-sm group-hover:bg-blue-50 transition-all">
              <ArrowLeft size={18} />
            </div>
            <span className="font-semibold text-sm">Back to Management</span>
          </button>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Analytics Overview</h1>
          <p className="text-slate-500 mt-1">Detailed financial breakdown and performance trends</p>
        </div>

        {/* TOP STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                <DollarSign size={24} />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">MONTHLY</span>
            </div>
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Revenue</h3>
            <p className="text-3xl font-black text-slate-900">₹{(totalRevenue / 1000).toFixed(1)}K</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">+12.5%</span>
            </div>
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Collected</h3>
            <p className="text-3xl font-black text-slate-900">₹{(totalCollected / 1000).toFixed(1)}K</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-rose-50 text-rose-600">
                <TrendingDown size={24} />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Expenses</h3>
            <p className="text-3xl font-black text-slate-900">₹{(totalExpenses / 1000).toFixed(1)}K</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
                <BarChart3 size={24} />
              </div>
              <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-md">{profitMargin}% Margin</span>
            </div>
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Net Profit</h3>
            <p className="text-3xl font-black text-purple-600">₹{(netProfit / 1000).toFixed(1)}K</p>
          </div>
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Monthly Trends - MUI Pro Inspired Area Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900">Monthly Trends</h3>
              <p className="text-sm text-slate-500">Revenue, Expenses & Profit growth</p>
            </div>
            
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0288d1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0288d1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d32f2f" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#d32f2f" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9c27b0" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#9c27b0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}}
                  tickFormatter={(value) => `₹${value/1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#0288d1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                  name="Revenue"
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  stroke="#9c27b0" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorProf)" 
                  name="Net Profit"
                />
                <Area 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#d32f2f" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fillOpacity={1} 
                  fill="url(#colorExp)" 
                  name="Expenses"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Expense Breakdown - Modern Donut Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900">Expense Breakdown</h3>
              <p className="text-sm text-slate-500">Distribution across categories</p>
            </div>

            <div className="relative">
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPie>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={85}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={categoryColors[entry.name] || COLORS[index % COLORS.length]} 
                        strokeWidth={0}
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString()}`}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                </RechartsPie>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-slate-400 text-xs font-bold uppercase">Total</span>
                <span className="text-2xl font-black text-slate-900">₹{(totalExpenses/1000).toFixed(1)}K</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
              {pieChartData.slice(0, 6).map((entry, index) => (
                <div key={index} className="flex items-center justify-between py-1 border-b border-slate-50">
                  <div className="flex items-center gap-2 truncate">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: categoryColors[entry.name] || COLORS[index % COLORS.length] }} />
                    <span className="text-xs font-medium text-slate-600 truncate">{entry.name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">₹{(entry.value/1000).toFixed(1)}k</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* EXPENSE TRACKER SECTION */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Transaction History</h3>
              <p className="text-sm text-slate-500">Manual expense logs for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
            </div>
            <button
              onClick={() => setShowExpenseModal(true)}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-100 font-semibold text-sm"
            >
              <Plus size={18} />
              Add Expense
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                  <th className="text-left py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Description</th>
                  <th className="text-right py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="text-right py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.sort((a, b) => new Date(b.date) - new Date(a.date)).map((expense) => (
                  <tr key={expense.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <span className="text-sm font-medium text-slate-600">
                        {new Date(expense.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: categoryColors[expense.category] || '#cbd5e1' }} />
                        <span className="text-sm font-bold text-slate-800">{expense.category}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-slate-500 italic">{expense.description}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-sm font-black text-slate-900">₹{expense.amount.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleEditExpense(expense)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDeleteExpense(expense.id)} className="p-2 text-slate-400 hover:text-rose-600 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* MODAL remains the same structure for consistency */}
        {showExpenseModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">{editingExpense ? 'Modify Expense' : 'New Expense Entry'}</h3>
                <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} className="text-slate-400" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Category</label>
                  <select
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                  >
                    <option value="">Choose category...</option>
                    {expenseCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Amount (₹)</label>
                    <input
                      type="number"
                      value={newExpense.amount}
                      onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                      placeholder="0.00"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Date</label>
                    <input
                      type="date"
                      value={newExpense.date}
                      onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Description</label>
                  <textarea
                    value={newExpense.description}
                    onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                    placeholder="Briefly describe this expense..."
                    rows="2"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm resize-none"
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-50 flex gap-3">
                <button onClick={closeModal} className="flex-1 px-6 py-3 text-slate-600 font-bold text-sm hover:text-slate-800 transition-colors">Cancel</button>
                <button
                  onClick={handleAddExpense}
                  disabled={!newExpense.category || !newExpense.amount || !newExpense.date}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Save size={16} />
                  {editingExpense ? 'Update' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}