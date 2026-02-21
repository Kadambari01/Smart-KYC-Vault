import { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Vault, Zap, Shield, FileText, Settings, LogOut, Bell, Menu, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { toast } from '@/components/Toast';

export function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useStore((state) => state.logout);
  const pendingRequests = useStore((state) => state.pendingRequests);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard/vault', icon: Vault, label: 'My Vault' },
    { path: '/dashboard/autofill', icon: Zap, label: 'Auto-Fill' },
    { path: '/dashboard/consent', icon: Shield, label: 'Consent Manager' },
    { path: '/dashboard/audit', icon: FileText, label: 'Audit Trail' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ];

  const getPageTitle = () => {
    const item = navItems.find((item) => item.path === location.pathname);
    return item?.label || 'Dashboard';
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Lock className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold text-white">KYC Vault</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-500/10 text-blue-400 border-l-4 border-blue-500'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-200 w-full"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <aside className="hidden md:block w-60 bg-slate-900 border-r border-slate-800 fixed h-screen">
        <Sidebar />
      </aside>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed left-0 top-0 bottom-0 w-60 bg-slate-900 border-r border-slate-800 z-50 md:hidden animate-in slide-in-from-left duration-300">
            <div className="flex justify-end p-4">
              <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <Sidebar />
          </aside>
        </>
      )}

      <div className="flex-1 md:ml-60">
        <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden text-slate-400 hover:text-white"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold text-white">{getPageTitle()}</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative text-slate-400 hover:text-white transition-colors"
                >
                  <Bell className="w-6 h-6" />
                  {pendingRequests.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                      {pendingRequests.length}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowNotifications(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 animate-in slide-in-from-top-2 duration-200">
                      <div className="p-4 border-b border-slate-700">
                        <h3 className="font-semibold text-white">Notifications</h3>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        <div className="p-4 hover:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-700">
                          <p className="text-sm text-white mb-1">
                            LIC Housing Finance requested access to your data
                          </p>
                          <p className="text-xs text-slate-400">2 hours ago</p>
                        </div>
                        <div className="p-4 hover:bg-slate-700/50 transition-colors cursor-pointer">
                          <p className="text-sm text-white mb-1">
                            Your KYC documents have been verified ✓
                          </p>
                          <p className="text-xs text-slate-400">1 day ago</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
                <div className="text-right">
                  <div className="text-sm font-medium text-white">Kadambari Anand</div>
                  <div className="text-xs text-green-400 flex items-center justify-end gap-1">
                    <Lock className="w-3 h-3" />
                    Vault Secured
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  KA
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
