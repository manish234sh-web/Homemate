import { useState } from 'react';
import { User, Package, Calendar, Settings, LogOut } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('orders');

  // Mock data for the dashboard
  const recentOrders = [
    { id: 'ORD-2026-089', item: 'Universal IR Blaster Hub', date: 'Jul 02, 2026', status: 'Delivered', price: '₹1499' },
    { id: 'ORD-2026-090', item: 'Warm White LED Strip (5m)', date: 'Jul 05, 2026', status: 'In Transit', price: '₹1299' }
  ];

  const upcomingServices = [
    { id: 'SRV-8832', type: 'Legacy Appliance Retrofitting', detail: 'Polar Efislim BLDC Fan Integration', date: 'Jul 14, 2026', time: '10:00 AM' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar: Profile Navigation */}
        <div className="w-full md:w-72 shrink-0">
          <div className="bg-surface rounded-xl border border-secondary/20 p-6 mb-6 flex flex-col items-center shadow-sm">
            <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-4 text-textDark">
              <User size={40} />
            </div>
            <h2 className="text-xl font-bold text-textDark">Admin User</h2>
            <p className="text-sm text-textLight">admin@homemate.com</p>
          </div>

          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${activeTab === 'orders' ? 'bg-textDark text-white shadow-md' : 'text-textLight hover:bg-surface border border-transparent hover:border-secondary/20'}`}
            >
              <Package size={20} /> My Orders
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${activeTab === 'services' ? 'bg-textDark text-white shadow-md' : 'text-textLight hover:bg-surface border border-transparent hover:border-secondary/20'}`}
            >
              <Calendar size={20} /> Service Bookings
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-textLight hover:bg-surface border border-transparent hover:border-secondary/20 transition-all font-medium">
              <Settings size={20} /> Account Settings
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 border border-transparent transition-all font-medium mt-4">
              <LogOut size={20} /> Sign Out
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-grow">
          {activeTab === 'orders' && (
            <div className="bg-surface rounded-xl border border-secondary/20 p-8 shadow-sm h-full">
              <h2 className="text-2xl font-bold text-textDark mb-6">Order History</h2>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-secondary/20 rounded-lg">
                    <div>
                      <p className="font-bold text-textDark">{order.item}</p>
                      <p className="text-sm text-textLight mt-1">Order #{order.id} • {order.date}</p>
                    </div>
                    <div className="mt-3 sm:mt-0 text-left sm:text-right">
                      <p className="font-bold text-textDark">{order.price}</p>
                      <span className={`inline-block mt-1 px-3 py-1 text-xs font-semibold rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="bg-surface rounded-xl border border-secondary/20 p-8 shadow-sm h-full">
              <h2 className="text-2xl font-bold text-textDark mb-6">Upcoming Appointments</h2>
              <div className="space-y-4">
                {upcomingServices.map((service) => (
                  <div key={service.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-secondary/20 rounded-lg">
                    <div>
                      <p className="font-bold text-textDark">{service.type}</p>
                      <p className="text-sm text-textLight mt-1">{service.detail}</p>
                      <p className="text-sm font-semibold text-primary mt-2">
                        {service.date} at {service.time}
                      </p>
                    </div>
                    <div className="mt-3 sm:mt-0">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                        Confirmed
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Profile;