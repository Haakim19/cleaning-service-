"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  CalendarCheck, 
  FileText, 
  Users, 
  Settings, 
  Search, 
  Bell, 
  CheckCircle2, 
  Clock, 
  XCircle,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  LogOut,
  Plus,
  Trash2,
  Mail,
  Briefcase,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAuth, setIsAuth] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [quotes, setQuotes] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
  const router = useRouter();

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, quotesRes, employeesRes, settingsRes] = await Promise.all([
        fetch('/api/admin/bookings'),
        fetch('/api/admin/quotes'),
        fetch('/api/admin/employees'),
        fetch('/api/admin/settings')
      ]);

      const [bookingsData, quotesData, employeesData, settingsData] = await Promise.all([
        bookingsRes.json(),
        quotesRes.json(),
        employeesRes.json(),
        settingsRes.json()
      ]);

      setBookings(Array.isArray(bookingsData) ? bookingsData : []);
      setQuotes(Array.isArray(quotesData) ? quotesData : []);
      setEmployees(Array.isArray(employeesData) ? employeesData : []);
      setSettings(settingsData || {});
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateSettings = async (newSettings: any) => {
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: newSettings })
      });
      if (res.ok) {
        setSettings({ ...settings, ...newSettings });
      }
    } catch (error) {
      console.error("Failed to update settings:", error);
    }
  };

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
      }
    } catch (error) {
      console.error("Failed to update booking status:", error);
    }
  };

  const handleAddEmployee = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/admin/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const newEmployee = await res.json();
        setEmployees([...employees, newEmployee]);
        setIsAddEmployeeModalOpen(false);
      }
    } catch (error) {
      console.error("Failed to add employee:", error);
    }
  };

  const handleDeleteEmployee = async (id: string) => {
    if (!confirm("Are you sure you want to remove this employee?")) return;
    try {
      const res = await fetch(`/api/admin/employees/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setEmployees(employees.filter(e => e.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete employee:", error);
    }
  };

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth !== "true") {
      router.push("/admin/login");
    } else {
      setIsAuth(true);
      fetchData();
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    router.push("/admin/login");
  };

  if (!isAuth) return null;

  const stats = [
    { label: "Total Bookings", value: bookings.length.toString(), icon: CalendarCheck, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "New Quotes", value: quotes.length.toString(), icon: FileText, color: "text-orange-500", bg: "bg-orange-50" },
    { label: "Total Revenue", value: `$${bookings.reduce((acc, b) => acc + (b.price || 0), 0).toLocaleString()}`, icon: DollarSign, color: "text-primary", bg: "bg-primary/10" },
    { label: "Employees", value: employees.length.toString(), icon: Users, color: "text-green-500", bg: "bg-green-50" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary text-white hidden lg:flex flex-col fixed inset-y-0">
        <div className="p-8">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-xl font-bold tracking-tight">HealthClean Admin</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "bookings", label: "Bookings", icon: CalendarCheck },
              { id: "quotes", label: "Quotes", icon: FileText },
              { id: "employees", label: "Employees", icon: Users },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-8 border-t border-white/10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-[10px] text-gray-500">Super Admin</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-secondary capitalize">{activeTab}</h2>
            {isLoading && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search everything..." 
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
              />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-secondary transition-colors" onClick={fetchData}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
          </div>
        </header>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                          <stat.icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                          <ArrowUpRight className="w-3 h-3" /> 2.4%
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                      <h3 className="text-2xl font-bold text-secondary">{stat.value}</h3>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Recent Bookings */}
                  <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                      <h3 className="font-bold text-secondary">Recent Bookings</h3>
                      <button onClick={() => setActiveTab("bookings")} className="text-xs font-bold text-primary hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-gray-50 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                          <tr>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Service</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {bookings.slice(0, 5).map((booking) => (
                            <tr key={booking.id} className="text-sm hover:bg-gray-50/50 transition-colors">
                              <td className="px-6 py-4">
                                <p className="font-bold text-secondary">{booking.name}</p>
                                <div className="flex flex-col text-[10px] text-gray-400">
                                  <span>{booking.email}</span>
                                  {booking.mobileNumber && <span>{booking.mobileNumber}</span>}
                                </div>
                              </td>
                              <td className="px-6 py-4 font-medium text-gray-600">{booking.service}</td>
                              <td className="px-6 py-4 text-gray-500">{booking.date}</td>
                              <td className="px-6 py-4">
                                <select 
                                  value={booking.status}
                                  onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}
                                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider focus:outline-none cursor-pointer border-none appearance-none ${
                                    booking.status === "confirmed" ? "bg-green-100 text-green-600" : 
                                    booking.status === "pending" ? "bg-orange-100 text-orange-600" : 
                                    booking.status === "completed" ? "bg-blue-100 text-blue-600" :
                                    "bg-red-100 text-red-600"
                                  }`}
                                >
                                  <option value="pending">Pending</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="completed">Completed</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                          {bookings.length === 0 && (
                            <tr>
                              <td colSpan={4} className="px-6 py-12 text-center text-gray-400 font-medium">No bookings found</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Recent Quotes */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                      <h3 className="font-bold text-secondary">Recent Quotes</h3>
                      <button onClick={() => setActiveTab("quotes")} className="text-xs font-bold text-primary hover:underline">View All</button>
                    </div>
                    <div className="p-6 space-y-6">
                      {quotes.slice(0, 5).map((quote) => (
                        <div key={quote.id} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-primary/20 transition-all cursor-pointer group">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="space-y-1 w-full">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-bold text-secondary">{quote.type}</p>
                              <span className="text-sm font-bold text-primary">${quote.total}</span>
                            </div>
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{quote.frequency} • {quote.size} sq ft</p>
                            <p className="text-[10px] text-gray-500">{new Date(quote.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                      {quotes.length === 0 && (
                        <div className="text-center py-12 text-gray-400 font-medium">No quotes found</div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "bookings" && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="font-bold text-secondary">All Bookings</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                      <tr>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Service</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Message</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="text-sm hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-bold text-secondary">{booking.name}</p>
                            <div className="flex flex-col text-xs text-gray-400">
                              <span>{booking.email}</span>
                              {booking.mobileNumber && <span>{booking.mobileNumber}</span>}
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-gray-600">{booking.service}</td>
                          <td className="px-6 py-4 text-gray-500">{booking.date}</td>
                          <td className="px-6 py-4 text-gray-500 max-w-xs truncate">{booking.message}</td>
                          <td className="px-6 py-4">
                            <select 
                              value={booking.status}
                              onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider focus:outline-none cursor-pointer border-none appearance-none ${
                                booking.status === "confirmed" ? "bg-green-100 text-green-600" : 
                                booking.status === "pending" ? "bg-orange-100 text-orange-600" : 
                                booking.status === "completed" ? "bg-blue-100 text-blue-600" :
                                "bg-red-100 text-red-600"
                              }`}
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === "quotes" && (
              <motion.div
                key="quotes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="font-bold text-secondary">All Quotes</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                      <tr>
                        <th className="px-6 py-4">Service Type</th>
                        <th className="px-6 py-4">Area Size</th>
                        <th className="px-6 py-4">Frequency</th>
                        <th className="px-6 py-4">Total Amount</th>
                        <th className="px-6 py-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {quotes.map((quote) => (
                        <tr key={quote.id} className="text-sm hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4 font-bold text-secondary">{quote.type}</td>
                          <td className="px-6 py-4 text-gray-600">{quote.size} sq ft</td>
                          <td className="px-6 py-4 text-gray-500">{quote.frequency}</td>
                          <td className="px-6 py-4 font-bold text-primary">${quote.total}</td>
                          <td className="px-6 py-4 text-gray-500">{new Date(quote.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === "employees" && (
              <motion.div
                key="employees"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-secondary">Employee Management</h3>
                  <button 
                    onClick={() => setIsAddEmployeeModalOpen(true)}
                    className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Employee
                  </button>
                </div>

                <AnimatePresence>
                  {isAddEmployeeModalOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 bg-secondary/20 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white rounded-[40px] p-8 lg:p-12 w-full max-w-lg shadow-2xl relative"
                      >
                        <button 
                          onClick={() => setIsAddEmployeeModalOpen(false)}
                          className="absolute top-8 right-8 p-2 hover:bg-gray-50 rounded-full transition-colors"
                        >
                          <XCircle className="w-6 h-6 text-gray-300" />
                        </button>

                        <div className="space-y-2 mb-10">
                          <h4 className="text-2xl font-bold text-secondary">Add New Employee</h4>
                          <p className="text-gray-400">Create a new staff account for the portal.</p>
                        </div>

                        <form onSubmit={handleAddEmployee} className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                            <input 
                              name="name"
                              required
                              type="text" 
                              placeholder="Jane Doe" 
                              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Work Email</label>
                            <input 
                              name="email"
                              required
                              type="email" 
                              placeholder="jane@healthclean.com" 
                              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mobile Number</label>
                            <input 
                              name="mobileNumber"
                              type="tel" 
                              placeholder="+1 234 567 8910" 
                              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Role</label>
                            <select 
                              name="role"
                              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                            >
                              <option value="staff">Staff Member</option>
                              <option value="lead">Team Lead</option>
                              <option value="admin">Admin</option>
                            </select>
                          </div>
                          <button type="submit" className="w-full btn-primary py-4 font-bold text-lg">Create Employee Account</button>
                        </form>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {employees.map((employee) => (
                    <div key={employee.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                          {employee.name.charAt(0)}
                        </div>
                        <button 
                          onClick={() => handleDeleteEmployee(employee.id)}
                          className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-bold text-secondary text-lg">{employee.name}</h4>
                          <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                            <Briefcase className="w-3 h-3" />
                            <span className="uppercase tracking-widest font-bold">{employee.role}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Mail className="w-4 h-4" />
                          <span>{employee.email}</span>
                        </div>
                        {employee.mobileNumber && (
                          <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <Phone className="w-4 h-4" />
                            <span>{employee.mobileNumber}</span>
                          </div>
                        )}
                        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            employee.status === "active" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                          }`}>
                            {employee.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {employees.length === 0 && (
                    <div className="col-span-full bg-white p-20 rounded-[40px] text-center border border-gray-100 shadow-sm">
                      <Users className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                      <h4 className="font-bold text-secondary">No Employees Yet</h4>
                      <p className="text-gray-400 text-sm">Start adding your team members to manage them here.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-4xl space-y-8"
              >
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-gray-50">
                    <h3 className="text-xl font-bold text-secondary">General Settings</h3>
                    <p className="text-sm text-gray-400 mt-1">Manage your website's core information and preferences.</p>
                  </div>
                  <div className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Business Name</label>
                        <input 
                          type="text" 
                          defaultValue={settings.businessName || "HealthClean"}
                          onBlur={(e) => handleUpdateSettings({ businessName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Support Email</label>
                        <input 
                          type="email" 
                          defaultValue={settings.supportEmail || "hello@healthclean.com"}
                          onBlur={(e) => handleUpdateSettings({ supportEmail: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Phone</label>
                        <input 
                          type="text" 
                          defaultValue={settings.contactPhone || "+1 234 567 8910"}
                          onBlur={(e) => handleUpdateSettings({ contactPhone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Base Hourly Rate ($)</label>
                        <input 
                          type="number" 
                          defaultValue={settings.baseRate || "45"}
                          onBlur={(e) => handleUpdateSettings({ baseRate: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-gray-50">
                    <h3 className="text-xl font-bold text-secondary">Notification Preferences</h3>
                    <p className="text-sm text-gray-400 mt-1">Choose how you want to be notified of new activity.</p>
                  </div>
                  <div className="p-8 space-y-6">
                    {[
                      { id: 'notifyNewBooking', label: 'New Booking Alerts', desc: 'Receive an email when a customer books a service.' },
                      { id: 'notifyNewQuote', label: 'Instant Quote Alerts', desc: 'Get notified when someone calculates a quote.' },
                      { id: 'notifyWeeklyReport', label: 'Weekly Summary', desc: 'A weekly report of all bookings and revenue.' },
                    ].map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                        <div>
                          <p className="font-bold text-secondary">{item.label}</p>
                          <p className="text-sm text-gray-400">{item.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer" 
                            checked={settings[item.id] === 'true'}
                            onChange={(e) => handleUpdateSettings({ [item.id]: e.target.checked ? 'true' : 'false' })}
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-red-50 rounded-[32px] border border-red-100 p-8 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-red-600">Maintenance Mode</h4>
                    <p className="text-sm text-red-500/80">Disables the public booking and quote forms temporarily.</p>
                  </div>
                  <button 
                    onClick={() => handleUpdateSettings({ maintenanceMode: settings.maintenanceMode === 'true' ? 'false' : 'true' })}
                    className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${
                      settings.maintenanceMode === 'true' 
                        ? "bg-red-600 text-white shadow-lg shadow-red-200" 
                        : "bg-white text-red-600 border border-red-200 hover:bg-red-100"
                    }`}
                  >
                    {settings.maintenanceMode === 'true' ? "Disable" : "Enable"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

