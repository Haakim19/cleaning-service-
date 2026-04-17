"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  LogOut, 
  MapPin, 
  Phone, 
  User,
  LayoutDashboard,
  ClipboardList,
  History,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmployeeDashboard() {
  const [isAuth, setIsAuth] = useState(false);
  const [activeTab, setActiveTab] = useState("schedule");
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem("employee_auth");
    if (auth !== "true") {
      router.push("/employee/login");
    } else {
      setIsAuth(true);
      fetchAssignments();
    }
  }, [router]);

  const fetchAssignments = async () => {
    setIsLoading(true);
    try {
      // For now, employees can see all pending bookings as their potential assignments
      const res = await fetch('/api/admin/bookings');
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch assignments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("employee_auth");
    router.push("/employee/login");
  };

  const handleUpdateStatus = async (id: string, status: string) => {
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
      console.error("Failed to update status:", error);
    }
  };

  if (!isAuth) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-secondary text-white flex flex-col fixed inset-y-0 z-30">
        <div className="p-8">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-xl font-bold tracking-tight">Staff Portal</span>
          </div>

          <nav className="space-y-2">
            {[
              { id: "schedule", label: "My Schedule", icon: Calendar },
              { id: "tasks", label: "Pending Tasks", icon: ClipboardList },
              { id: "history", label: "Job History", icon: History },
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
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold">Staff Member</p>
              <p className="text-[10px] text-gray-500">Cleaner Lead</p>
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
      <main className="flex-1 lg:ml-64 p-4 lg:p-8">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary">Welcome back, Staff!</h1>
            <p className="text-gray-500 font-medium">You have {bookings.filter(b => b.status === 'pending').length} assignments today.</p>
          </div>
          {isLoading && <Loader2 className="w-6 h-6 text-primary animate-spin" />}
        </header>

        <AnimatePresence mode="wait">
          {activeTab === "schedule" && (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold text-secondary flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Today's Assignments
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookings.filter(b => b.status === 'pending').map((job) => (
                  <div key={job.id} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[60px] -mr-6 -mt-6 group-hover:bg-primary/10 transition-colors" />
                    
                    <div className="space-y-6 relative">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">{job.service}</span>
                          <h3 className="text-xl font-bold text-secondary mt-3">{job.name}</h3>
                        </div>
                        <button className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-primary transition-colors">
                          <Phone className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>Appointment: {job.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>Customer Email: {job.email}</span>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-gray-50 flex items-center justify-between gap-4">
                        <select 
                          value={job.status}
                          onChange={(e) => handleUpdateStatus(job.id, e.target.value)}
                          className={`flex-1 px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 focus:outline-none cursor-pointer appearance-none ${
                            job.status === 'confirmed' ? 'bg-primary text-white' : 
                            job.status === 'completed' ? 'bg-blue-500 text-white' :
                            'bg-gray-100 text-gray-500'
                          }`}
                        >
                          <option value="pending">Mark Pending</option>
                          <option value="confirmed">Confirm Job</option>
                          <option value="completed">Mark Completed</option>
                          <option value="cancelled">Cancel Job</option>
                        </select>
                        <button className="px-6 py-3 rounded-2xl bg-gray-50 text-gray-500 font-bold text-sm hover:bg-gray-100 transition-colors">
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {bookings.filter(b => b.status === 'pending').length === 0 && (
                  <div className="col-span-full bg-white p-20 rounded-[40px] text-center border border-gray-100 shadow-sm">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h4 className="font-bold text-secondary">All Caught Up!</h4>
                    <p className="text-gray-400 text-sm">No new assignments for now. Check back later.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab !== "schedule" && (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-20 rounded-[40px] text-center border border-gray-100 shadow-sm"
            >
              <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <h4 className="font-bold text-secondary capitalize">{activeTab} Section</h4>
              <p className="text-gray-400 text-sm">This section is being updated with real-time job data.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
