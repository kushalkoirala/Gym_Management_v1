'use client';
import React, { useState } from 'react';
import { Bell, Users, TrendingUp, Calendar, DollarSign, Activity, ChevronRight, Menu, X, Download, Send } from 'lucide-react';
import Link from 'next/link';

export default function GymDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Demo data
  const stats = {
    totalMembers: 247,
    activeMembers: 218,
    expiringThisWeek: 12,
    monthlyRevenue: 45680,
    revenueGrowth: 12.5,
    newMembersThisMonth: 23
  };

  const expiringMembers = [
    { id: 1, name: 'Rajesh Kumar', daysLeft: 2, plan: 'Premium', amount: 2500, phone: '+91 98765 43210' },
    { id: 2, name: 'Priya Sharma', daysLeft: 3, plan: 'Basic', amount: 1500, phone: '+91 98765 43211' },
    { id: 3, name: 'Amit Patel', daysLeft: 5, plan: 'Gold', amount: 3500, phone: '+91 98765 43212' },
    { id: 4, name: 'Sneha Reddy', daysLeft: 6, plan: 'Premium', amount: 2500, phone: '+91 98765 43213' },
  ];

  const recentPayments = [
    { id: 1, name: 'Arjun Singh', amount: 2500, date: '2026-01-28', status: 'paid', plan: 'Premium' },
    { id: 2, name: 'Kavita Desai', amount: 1500, date: '2026-01-28', status: 'paid', plan: 'Basic' },
    { id: 3, name: 'Rahul Verma', amount: 3500, date: '2026-01-27', status: 'paid', plan: 'Gold' },
    { id: 4, name: 'Neha Gupta', amount: 2500, date: '2026-01-27', status: 'paid', plan: 'Premium' },
    { id: 5, name: 'Vikram Joshi', amount: 1500, date: '2026-01-26', status: 'pending', plan: 'Basic' },
  ];

  const revenueData = [
    { month: 'Jul', revenue: 32000, expenses: 15000 },
    { month: 'Aug', revenue: 35000, expenses: 16000 },
    { month: 'Sep', revenue: 38000, expenses: 15500 },
    { month: 'Oct', revenue: 40000, expenses: 17000 },
    { month: 'Nov', revenue: 42000, expenses: 16500 },
    { month: 'Dec', revenue: 41000, expenses: 18000 },
    { month: 'Jan', revenue: 45680, expenses: 17500 },
  ];

  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
  const maxExpense = Math.max(...revenueData.map(d => d.expenses));

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-orange-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-amber-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform bg-white/80 backdrop-blur-xl border-r border-orange-100 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-full px-4 py-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
              FitFlow
            </h2>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X size={24} />
            </button>
          </div>
          
          <nav className="space-y-2">
            {[
              { icon: Activity, label: 'Dashboard', active: true, link:"/dashboard"  },
              { icon: Users, label: 'Members', active: false, link:"/dashboard"  },
              { icon: DollarSign, label: 'Payments', active: false, link:"/dashboard"  },
              { icon: Calendar, label: 'Schedule', active: false,  link:"/dashboard"  },
              { icon: TrendingUp, label: 'Analytics', active: false, link:"/dashboard/analytics" },
            ].map((item, idx) => (
              <Link href={item.link} key={idx}>
              <button
                key={idx}
                className={`w-full flex items-center cursor-pointer gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active 
                    ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/30' 
                    : 'text-gray-600 hover:bg-gradient-to-r hover:from-orange-50 hover:to-rose-50'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64 relative z-10">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-orange-100 sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                  <Menu size={24} />
                </button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Dashboard</h1>
                  <p className="text-sm text-gray-500 mt-1">Welcome back, Gym Owner! 👋</p>
                </div>
              </div>
              <button className="relative p-2 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Alert Banner - Expiring Soon */}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {[
              { 
                title: 'Total Members', 
                value: stats.totalMembers, 
                icon: Users, 
                color: 'from-blue-500 to-cyan-500',
                bgColor: 'from-blue-50 to-cyan-50',
                change: '+5.2%'
              },
              { 
                title: 'Active Members', 
                value: stats.activeMembers, 
                icon: Activity, 
                color: 'from-green-500 to-emerald-500',
                bgColor: 'from-green-50 to-emerald-50',
                change: '+3.1%'
              },
              { 
                title: 'Expiring This Week', 
                value: stats.expiringThisWeek, 
                icon: Calendar, 
                color: 'from-orange-500 to-rose-500',
                bgColor: 'from-orange-50 to-rose-50',
                change: '-2 from last week'
              },
              { 
                title: 'Monthly Revenue', 
                value: `₹${(stats.monthlyRevenue / 1000).toFixed(1)}K`, 
                icon: DollarSign, 
                color: 'from-purple-500 to-pink-500',
                bgColor: 'from-purple-50 to-pink-50',
                change: `+${stats.revenueGrowth}%`
              },
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                    <stat.icon size={24} />
                  </div>
                  <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
            ))}
          </div>

    

            <div className="mb-6 bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl p-6 text-white shadow-2xl shadow-rose-500/30 animate-pulse">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Bell size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">Memberships kk Expiring Soon!</h3>
                <p className="text-white/90 text-sm mb-3">{expiringMembers.length} members have memberships expiring within the next 7 days</p>
                <button className="px-4 py-2 bg-white text-orange-600 rounded-lg font-semibold text-sm hover:bg-orange-50 transition-all">
                   Automatic Reminder Sent
                </button>
              </div>
            </div>
          </div>

                          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { label: 'Add Member', icon: Users, color: 'from-blue-500 to-cyan-500' },
              { label: 'Record Payment', icon: DollarSign, color: 'from-green-500 to-emerald-500' },
              { label: 'Send Invoices', icon: Send, color: 'from-purple-500 to-pink-500' },
              { label: 'View Reports', icon: TrendingUp, color: 'from-orange-500 to-rose-500' },
            ].map((action, idx) => (
              <button
                key={idx}
                className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-orange-100 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 group"
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <action.icon size={24} />
                </div>
                <p className="text-sm font-semibold text-gray-700 text-center">{action.label}</p>
              </button>
            ))}
          </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Expiring Memberships */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-100 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-1">Expiring Soon</h2>
                  <p className="text-sm text-gray-500">Members requiring attention</p>
                </div>
                <button className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:shadow-lg transition-all">
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="space-y-3">
                {expiringMembers.map((member) => (
                  <div 
                    key={member.id} 
                    className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-xl p-4 border border-orange-200 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{member.name}</h3>
                        <p className="text-sm text-gray-600">{member.plan} Plan</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        member.daysLeft <= 2 
                          ? 'bg-red-500 text-white animate-pulse' 
                          : 'bg-orange-500 text-white'
                      }`}>
                        {member.daysLeft} days left
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">₹{member.amount}</span>
                      <div className="flex gap-2">
                        <button className="p-2 bg-white rounded-lg hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:text-white transition-all group">
                          <Send size={16} className="group-hover:scale-110 transition-transform" />
                        </button>
                        <button className="p-2 bg-white rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 hover:text-white transition-all group">
                          <Download size={16} className="group-hover:scale-110 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-orange-500/40 transition-all">
                Send WhatsApp Reminders to All
              </button>
            </div>

            {/* Recent Payments */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-100 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-1">Recent Payments</h2>
                  <p className="text-sm text-gray-500">Latest transactions</p>
                </div>
                <button className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:shadow-lg transition-all">
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="space-y-3">
                {recentPayments.map((payment) => (
                  <div 
                    key={payment.id} 
                    className={`rounded-xl p-4 border hover:shadow-lg transition-all ${
                      payment.status === 'paid' 
                        ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                        : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{payment.name}</h3>
                        <p className="text-xs text-gray-500">{payment.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        payment.status === 'paid' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-amber-500 text-white'
                      }`}>
                        {payment.status === 'paid' ? '✓ Paid' : 'Pending'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-700">₹{payment.amount}</span>
                        <span className="text-xs text-gray-500">• {payment.plan}</span>
                      </div>
                      {payment.status === 'paid' && (
                        <button className="p-2 bg-white rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 hover:text-white transition-all group">
                          {/* <Send size={16} className="group-hover:scale-110 transition-transform" title="Send Invoice" /> */}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="mb-8 mt-8 bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-100 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-1">Revenue Overview</h2>
                <p className="text-sm text-gray-500">Track your income and expenses</p>
              </div>
              <div className="flex gap-2">
                {['week', 'month', 'year'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedPeriod === period
                        ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {period.charAt(0).toUpperCase() + period.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative h-64 sm:h-80">
              <div className="absolute inset-0 flex items-end justify-between gap-2 sm:gap-4 px-2">
                {revenueData.map((data, idx) => {
                  const revenueHeight = (data.revenue / maxRevenue) * 100;
                  const expenseHeight = (data.expenses / maxExpense) * 100;
                  
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex gap-1 items-end justify-center" style={{ height: '100%' }}>
                        <div 
                          className="flex-1 bg-gradient-to-t from-green-500 to-emerald-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all relative group"
                          style={{ height: `${revenueHeight}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            ₹{(data.revenue / 1000).toFixed(1)}K
                          </div>
                        </div>
                        <div 
                          className="flex-1 bg-gradient-to-t from-rose-500 to-orange-400 rounded-t-lg shadow-lg hover:shadow-xl transition-all relative group"
                          style={{ height: `${expenseHeight}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            ₹{(data.expenses / 1000).toFixed(1)}K
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-gray-600">{data.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-br from-green-500 to-emerald-400 rounded"></div>
                <span className="text-sm text-gray-600 font-medium">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-br from-rose-500 to-orange-400 rounded"></div>
                <span className="text-sm text-gray-600 font-medium">Expenses</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Net Profit (January)</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{((revenueData[revenueData.length - 1].revenue - revenueData[revenueData.length - 1].expenses) / 1000).toFixed(1)}K
                  </p>
                </div>
                <div className="p-3 bg-green-500 text-white rounded-xl">
                  <TrendingUp size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Two Column Layout */}
         

          {/* Quick Actions */}

        </main>
      </div>
    </div>
  );
}