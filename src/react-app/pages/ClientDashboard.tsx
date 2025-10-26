import { useState, useEffect } from 'react';
import { Plus, Truck, Clock, MapPin, Phone, Star, Package, Calendar } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import { useUser } from '@/react-app/hooks/useUser';
import type { Booking } from '@/shared/types';

export default function ClientDashboard() {
  const { user } = useUser();
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // Demo data - in real app this would fetch from API
    const demoActiveBookings: Booking[] = [
      {
        id: 'book-001',
        client_id: user?.id || '1',
        driver_id: 'driver-001',
        material_type: 'gravel',
        quantity: 15,
        unit: 'tons',
        pickup_address: '123 Quarry Rd, Construction City',
        delivery_address: '456 Building Site Ave, Construction City',
        pickup_lat: 40.7128,
        pickup_lng: -74.0060,
        delivery_lat: 40.7589,
        delivery_lng: -73.9851,
        status: 'in_transit',
        estimated_price: 450,
        scheduled_pickup: '2024-01-20T10:00:00Z',
        estimated_delivery: '2024-01-20T12:30:00Z',
        special_instructions: 'Gate code: 1234. Contact site foreman upon arrival.',
        created_at: '2024-01-20T08:00:00Z',
        updated_at: '2024-01-20T10:15:00Z',
      },
      {
        id: 'book-002',
        client_id: user?.id || '1',
        material_type: 'concrete',
        quantity: 8,
        unit: 'cubic yards',
        pickup_address: '789 Concrete Plant Dr, Industrial Park',
        delivery_address: '321 Foundation St, Construction City',
        pickup_lat: 40.6892,
        pickup_lng: -74.0445,
        delivery_lat: 40.7282,
        delivery_lng: -73.7949,
        status: 'confirmed',
        estimated_price: 320,
        scheduled_pickup: '2024-01-20T14:00:00Z',
        estimated_delivery: '2024-01-20T16:00:00Z',
        created_at: '2024-01-20T09:30:00Z',
        updated_at: '2024-01-20T09:30:00Z',
      },
    ];

    const demoRecentBookings: Booking[] = [
      {
        id: 'book-003',
        client_id: user?.id || '1',
        driver_id: 'driver-002',
        material_type: 'sand',
        quantity: 12,
        unit: 'tons',
        pickup_address: 'Sand & Gravel Co, Highway 101',
        delivery_address: 'Downtown Construction Site',
        pickup_lat: 40.7505,
        pickup_lng: -73.9934,
        delivery_lat: 40.7614,
        delivery_lng: -73.9776,
        status: 'delivered',
        estimated_price: 380,
        final_price: 380,
        scheduled_pickup: '2024-01-19T09:00:00Z',
        actual_pickup: '2024-01-19T09:15:00Z',
        estimated_delivery: '2024-01-19T11:00:00Z',
        actual_delivery: '2024-01-19T10:45:00Z',
        created_at: '2024-01-19T07:00:00Z',
        updated_at: '2024-01-19T10:45:00Z',
      },
    ];

    setActiveBookings(demoActiveBookings);
    setRecentBookings(demoRecentBookings);
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'assigned': return 'bg-purple-100 text-purple-800';
      case 'in_transit': return 'bg-orange-100 text-orange-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Layout title="Client Dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Truck className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Active Deliveries</p>
                <p className="text-2xl font-bold text-slate-900">{activeBookings.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">This Month</p>
                <p className="text-2xl font-bold text-slate-900">24</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Avg Delivery Time</p>
                <p className="text-2xl font-bold text-slate-900">2.3h</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Satisfaction</p>
                <p className="text-2xl font-bold text-slate-900">4.8/5</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">Active Deliveries</h2>
                  <a
                    href="/book"
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Book Truck</span>
                  </a>
                </div>
              </div>
              
              <div className="divide-y divide-slate-200">
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-slate-900">
                            {booking.quantity} {booking.unit} of {booking.material_type}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {booking.status.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1">
                          <MapPin className="inline h-4 w-4 mr-1" />
                          {booking.delivery_address}
                        </p>
                        <p className="text-sm text-slate-600">
                          <Calendar className="inline h-4 w-4 mr-1" />
                          ETA: {formatDate(booking.estimated_delivery)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900">${booking.estimated_price}</p>
                        {booking.driver_id && (
                          <button className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center space-x-1 mt-2">
                            <Phone className="h-4 w-4" />
                            <span>Contact Driver</span>
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <a
                        href={`/track/${booking.id}`}
                        className="flex-1 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors text-center font-medium"
                      >
                        Track Live
                      </a>
                      {booking.status === 'confirmed' && (
                        <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium">
                          Modify Booking
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                
                {activeBookings.length === 0 && (
                  <div className="p-12 text-center">
                    <Truck className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No active deliveries</h3>
                    <p className="text-slate-600 mb-6">Book your first truck to get started</p>
                    <a
                      href="/book"
                      className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium inline-flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Book Truck</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="/book"
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 px-4 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all font-medium flex items-center justify-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Book New Delivery</span>
                </a>
                <button className="w-full bg-slate-100 text-slate-700 py-3 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Emergency Delivery
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-3 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Schedule Recurring
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Recent Deliveries</h3>
              </div>
              <div className="divide-y divide-slate-200">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 text-sm">
                          {booking.quantity} {booking.unit} {booking.material_type}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          {formatDate(booking.actual_delivery || booking.estimated_delivery)}
                        </p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        ${booking.final_price || booking.estimated_price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-slate-200">
                <button className="w-full text-orange-600 hover:text-orange-700 font-medium text-sm">
                  View All History
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
