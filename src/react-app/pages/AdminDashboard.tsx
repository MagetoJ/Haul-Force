import { useState, useEffect } from 'react';
import { Users, Truck, DollarSign, AlertTriangle, TrendingUp, MapPin } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import type { Booking, Driver } from '@/shared/types';

export default function AdminDashboard() {
  const [metrics] = useState({
    activeDrivers: 24,
    activeBookings: 18,
    todayRevenue: 12450,
    monthlyRevenue: 347800,
    avgDeliveryTime: 2.3,
    customerSatisfaction: 4.8,
  });

  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [alerts] = useState([
    { id: 1, type: 'warning', message: 'Driver John Smith CDL expires in 30 days', priority: 'medium' },
    { id: 2, type: 'error', message: 'Vehicle #247 failed DVIR inspection', priority: 'high' },
    { id: 3, type: 'info', message: '5 new driver applications pending review', priority: 'low' },
  ]);

  useEffect(() => {
    // Demo data
    const demoBookings: Booking[] = [
      {
        id: 'book-001',
        client_id: 'client-001',
        driver_id: 'driver-001',
        material_type: 'gravel',
        quantity: 15,
        unit: 'tons',
        pickup_address: '123 Quarry Rd',
        delivery_address: '456 Building Site Ave',
        pickup_lat: 40.7128,
        pickup_lng: -74.0060,
        delivery_lat: 40.7589,
        delivery_lng: -73.9851,
        status: 'in_transit',
        estimated_price: 450,
        scheduled_pickup: '2024-01-20T10:00:00Z',
        estimated_delivery: '2024-01-20T12:30:00Z',
        created_at: '2024-01-20T08:00:00Z',
        updated_at: '2024-01-20T10:15:00Z',
      },
      {
        id: 'book-002',
        client_id: 'client-002',
        driver_id: 'driver-002',
        material_type: 'concrete',
        quantity: 8,
        unit: 'cubic yards',
        pickup_address: '789 Concrete Plant Dr',
        delivery_address: '321 Foundation St',
        pickup_lat: 40.6892,
        pickup_lng: -74.0445,
        delivery_lat: 40.7282,
        delivery_lng: -73.7949,
        status: 'delivered',
        estimated_price: 320,
        final_price: 320,
        scheduled_pickup: '2024-01-20T09:00:00Z',
        estimated_delivery: '2024-01-20T11:00:00Z',
        actual_delivery: '2024-01-20T10:45:00Z',
        created_at: '2024-01-20T07:00:00Z',
        updated_at: '2024-01-20T10:45:00Z',
      },
    ];

    const demoDrivers: Driver[] = [
      {
        id: 'driver-001',
        user_id: 'user-001',
        cdl_number: 'CDL123456',
        cdl_expiry: '2025-06-15',
        vehicle_type: 'dump_truck',
        vehicle_capacity: 25,
        current_lat: 40.7128,
        current_lng: -74.0060,
        status: 'busy',
        rating: 4.8,
        total_deliveries: 342,
        hos_remaining: 6.5,
        last_dvir: '2024-01-20T06:00:00Z',
        created_at: '2023-01-15T00:00:00Z',
        updated_at: '2024-01-20T10:00:00Z',
      },
      {
        id: 'driver-002',
        user_id: 'user-002',
        cdl_number: 'CDL789012',
        cdl_expiry: '2024-12-20',
        vehicle_type: 'flatbed',
        vehicle_capacity: 30,
        current_lat: 40.7589,
        current_lng: -73.9851,
        status: 'available',
        rating: 4.6,
        total_deliveries: 278,
        hos_remaining: 8.0,
        last_dvir: '2024-01-20T06:15:00Z',
        created_at: '2023-03-22T00:00:00Z',
        updated_at: '2024-01-20T11:00:00Z',
      },
    ];

    setRecentBookings(demoBookings);
    setDrivers(demoDrivers);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'busy': return 'bg-orange-100 text-orange-800';
      case 'off_duty': return 'bg-gray-100 text-gray-800';
      case 'driving': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getBookingStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'in_transit': return 'bg-orange-100 text-orange-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'error': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Layout title="Admin Dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Active Drivers</p>
                <p className="text-2xl font-bold text-slate-900">{metrics.activeDrivers}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Truck className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Active Deliveries</p>
                <p className="text-2xl font-bold text-slate-900">{metrics.activeBookings}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(metrics.todayRevenue)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Monthly Revenue</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(metrics.monthlyRevenue)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  <span>System Alerts</span>
                </h2>
              </div>
              <div className="divide-y divide-slate-200">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-4 border-l-4 ${getAlertColor(alert.type)}`}>
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{alert.message}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        alert.priority === 'high' ? 'bg-red-100 text-red-800' :
                        alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {alert.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Recent Bookings</h2>
              </div>
              
              <div className="divide-y divide-slate-200">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-slate-900">
                            Booking #{booking.id.slice(-3)}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBookingStatusColor(booking.status)}`}>
                            {booking.status.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1">
                          {booking.quantity} {booking.unit} of {booking.material_type}
                        </p>
                        <p className="text-sm text-slate-600">
                          <MapPin className="inline h-4 w-4 mr-1" />
                          {booking.delivery_address}
                        </p>
                        {booking.driver_id && (
                          <p className="text-sm text-slate-600 mt-1">
                            Driver: {booking.driver_id.slice(-3)}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-slate-900">
                          {formatCurrency(booking.final_price || booking.estimated_price)}
                        </p>
                        <p className="text-sm text-slate-500">
                          {formatTime(booking.scheduled_pickup)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button className="flex-1 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors text-center font-medium">
                        View Details
                      </button>
                      <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium">
                        Assign Driver
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-6 border-t border-slate-200">
                <button className="w-full text-orange-600 hover:text-orange-700 font-medium">
                  View All Bookings
                </button>
              </div>
            </div>
          </div>

          {/* Fleet Status */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Fleet Status</h3>
              </div>
              
              <div className="divide-y divide-slate-200">
                {drivers.map((driver) => (
                  <div key={driver.id} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium text-slate-900">Driver #{driver.id.slice(-3)}</p>
                        <p className="text-sm text-slate-600">{driver.vehicle_type.replace('_', ' ')}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(driver.status)}`}>
                        {driver.status.replace('_', ' ')}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-sm text-slate-600">
                      <div className="flex justify-between">
                        <span>HOS Remaining:</span>
                        <span className={driver.hos_remaining < 3 ? 'text-red-600 font-medium' : 'text-slate-900'}>
                          {driver.hos_remaining}h
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rating:</span>
                        <span className="text-slate-900">{driver.rating}/5 ⭐</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Deliveries:</span>
                        <span className="text-slate-900">{driver.total_deliveries}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-slate-200">
                <button className="w-full text-orange-600 hover:text-orange-700 font-medium text-sm">
                  View All Drivers
                </button>
              </div>
            </div>

            {/* Performance Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Performance Summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Avg Delivery Time</span>
                  <span className="font-semibold text-slate-900">{metrics.avgDeliveryTime}h</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Customer Satisfaction</span>
                  <span className="font-semibold text-slate-900">{metrics.customerSatisfaction}/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">On-Time Delivery</span>
                  <span className="font-semibold text-green-600">94%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Fleet Utilization</span>
                  <span className="font-semibold text-slate-900">78%</span>
                </div>
              </div>
              
              <button className="w-full mt-4 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                View Detailed Analytics
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium">
                  Add New Driver
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Generate Report
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Manage Compliance
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
