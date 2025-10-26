import { useState, useEffect } from 'react';
import { Clock, MapPin, AlertTriangle, CheckCircle, Camera, Navigation, Phone, FileText } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import { useUser } from '@/react-app/hooks/useUser';
import type { Booking, Driver } from '@/shared/types';

export default function DriverDashboard() {
  const { user } = useUser();
  const [driverData, setDriverData] = useState<Driver | null>(null);
  const [assignedBookings, setAssignedBookings] = useState<Booking[]>([]);
  const [hosRemaining] = useState(8.5);
  const [dvirStatus, setDvirStatus] = useState<'pending' | 'completed'>('completed');

  useEffect(() => {
    // Demo driver data
    const demoDriver: Driver = {
      id: 'driver-001',
      user_id: user?.id || '1',
      cdl_number: 'CDL123456',
      cdl_expiry: '2025-06-15',
      vehicle_type: 'dump_truck',
      vehicle_capacity: 25,
      current_lat: 40.7128,
      current_lng: -74.0060,
      status: 'available',
      rating: 4.8,
      total_deliveries: 342,
      hos_remaining: 8.5,
      last_dvir: '2024-01-20T06:00:00Z',
      created_at: '2023-01-15T00:00:00Z',
      updated_at: '2024-01-20T10:00:00Z',
    };

    const demoBookings: Booking[] = [
      {
        id: 'book-001',
        client_id: 'client-001',
        driver_id: user?.id || '1',
        material_type: 'gravel',
        quantity: 15,
        unit: 'tons',
        pickup_address: '123 Quarry Rd, Construction City',
        delivery_address: '456 Building Site Ave, Construction City',
        pickup_lat: 40.7128,
        pickup_lng: -74.0060,
        delivery_lat: 40.7589,
        delivery_lng: -73.9851,
        status: 'assigned',
        estimated_price: 450,
        scheduled_pickup: '2024-01-20T10:00:00Z',
        estimated_delivery: '2024-01-20T12:30:00Z',
        special_instructions: 'Gate code: 1234. Contact site foreman upon arrival.',
        created_at: '2024-01-20T08:00:00Z',
        updated_at: '2024-01-20T10:15:00Z',
      },
    ];

    setDriverData(demoDriver);
    setAssignedBookings(demoBookings);
  }, [user]);

  const getHosStatusColor = (hours: number) => {
    if (hours > 4) return 'text-green-600';
    if (hours > 2) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const handleStartDelivery = (bookingId: string) => {
    setAssignedBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'in_transit' as const }
          : booking
      )
    );
  };

  const handleCompleteDVIR = () => {
    setDvirStatus('completed');
  };

  return (
    <Layout title="Driver Dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Status</p>
                <p className="text-lg font-bold text-green-600">Available</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">HOS Remaining</p>
                <p className={`text-lg font-bold ${getHosStatusColor(hosRemaining)}`}>
                  {hosRemaining}h
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Today's Deliveries</p>
                <p className="text-lg font-bold text-slate-900">{assignedBookings.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <MapPin className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-600">Total Deliveries</p>
                <p className="text-lg font-bold text-slate-900">{driverData?.total_deliveries}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Assigned Deliveries */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Today's Assignments</h2>
              </div>
              
              <div className="divide-y divide-slate-200">
                {assignedBookings.map((booking) => (
                  <div key={booking.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-slate-900">
                            {booking.quantity} {booking.unit} of {booking.material_type}
                          </h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            {booking.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex items-start space-x-2">
                            <MapPin className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-700">Pickup</p>
                              <p className="text-sm text-slate-600">{booking.pickup_address}</p>
                              <p className="text-xs text-slate-500">{formatTime(booking.scheduled_pickup)}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start space-x-2">
                            <MapPin className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-700">Delivery</p>
                              <p className="text-sm text-slate-600">{booking.delivery_address}</p>
                              <p className="text-xs text-slate-500">ETA: {formatTime(booking.estimated_delivery)}</p>
                            </div>
                          </div>
                        </div>

                        {booking.special_instructions && (
                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                            <p className="text-sm text-amber-800">
                              <strong>Special Instructions:</strong> {booking.special_instructions}
                            </p>
                          </div>
                        )}
                      </div>
                      
                      <div className="text-right ml-4">
                        <p className="text-lg font-semibold text-slate-900">${booking.estimated_price}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button className="flex-1 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium flex items-center justify-center space-x-2">
                        <Navigation className="h-4 w-4" />
                        <span>Navigate</span>
                      </button>
                      <button className="flex-1 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium flex items-center justify-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>Contact Client</span>
                      </button>
                      {booking.status === 'assigned' && (
                        <button 
                          onClick={() => handleStartDelivery(booking.id)}
                          className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                        >
                          Start Delivery
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                
                {assignedBookings.length === 0 && (
                  <div className="p-12 text-center">
                    <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No assignments today</h3>
                    <p className="text-slate-600">Check back later for new delivery assignments</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Compliance Status */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Compliance Status</h3>
              
              <div className="space-y-4">
                {/* HOS Status */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className={`h-5 w-5 ${getHosStatusColor(hosRemaining)}`} />
                    <div>
                      <p className="font-medium text-slate-900">Hours of Service</p>
                      <p className="text-sm text-slate-600">Daily driving limit</p>
                    </div>
                  </div>
                  <span className={`font-bold ${getHosStatusColor(hosRemaining)}`}>
                    {hosRemaining}h
                  </span>
                </div>

                {/* DVIR Status */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {dvirStatus === 'completed' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-medium text-slate-900">Pre-Trip DVIR</p>
                      <p className="text-sm text-slate-600">Vehicle inspection</p>
                    </div>
                  </div>
                  {dvirStatus === 'completed' ? (
                    <span className="text-green-600 font-medium">Complete</span>
                  ) : (
                    <button 
                      onClick={handleCompleteDVIR}
                      className="bg-yellow-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-yellow-700 transition-colors"
                    >
                      Complete
                    </button>
                  )}
                </div>

                {/* CDL Status */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-slate-900">CDL License</p>
                      <p className="text-sm text-slate-600">Expires {formatDate(driverData?.cdl_expiry || '')}</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Valid</span>
                </div>
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Vehicle Information</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Type</span>
                  <span className="font-medium text-slate-900">Dump Truck</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Capacity</span>
                  <span className="font-medium text-slate-900">{driverData?.vehicle_capacity} tons</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Rating</span>
                  <span className="font-medium text-slate-900">{driverData?.rating}/5 ⭐</span>
                </div>
              </div>

              <button className="w-full mt-4 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium flex items-center justify-center space-x-2">
                <Camera className="h-4 w-4" />
                <span>Update Vehicle Photos</span>
              </button>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Emergency Contacts</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Dispatch Emergency</span>
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Roadside Assistance
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
