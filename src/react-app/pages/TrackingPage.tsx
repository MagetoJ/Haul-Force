import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { MapPin, Truck, Phone, User, Package, Navigation, CheckCircle } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import type { Booking, TrackingEvent } from '@/shared/types';

export default function TrackingPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [trackingEvents, setTrackingEvents] = useState<TrackingEvent[]>([]);
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [eta, setEta] = useState<string>('');

  useEffect(() => {
    // Demo booking data
    const demoBooking: Booking = {
      id: bookingId || 'book-001',
      client_id: 'client-001',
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
      actual_pickup: '2024-01-20T10:15:00Z',
      estimated_delivery: '2024-01-20T12:30:00Z',
      special_instructions: 'Gate code: 1234. Contact site foreman upon arrival.',
      created_at: '2024-01-20T08:00:00Z',
      updated_at: '2024-01-20T11:00:00Z',
    };

    const demoEvents: TrackingEvent[] = [
      {
        id: 'event-001',
        booking_id: bookingId || 'book-001',
        event_type: 'pickup_completed',
        timestamp: '2024-01-20T10:15:00Z',
        lat: 40.7128,
        lng: -74.0060,
        notes: 'Material loaded successfully. Weight: 15.2 tons',
      },
      {
        id: 'event-002',
        booking_id: bookingId || 'book-001',
        event_type: 'in_transit',
        timestamp: '2024-01-20T10:30:00Z',
        lat: 40.7282,
        lng: -74.0010,
        notes: 'En route to delivery location',
      },
      {
        id: 'event-003',
        booking_id: bookingId || 'book-001',
        event_type: 'in_transit',
        timestamp: '2024-01-20T11:00:00Z',
        lat: 40.7456,
        lng: -73.9890,
        notes: 'Approximately 5 minutes from delivery site',
      },
    ];

    setBooking(demoBooking);
    setTrackingEvents(demoEvents);
    setDriverLocation({ lat: 40.7456, lng: -73.9890 });
    setEta('12:35 PM');

    // Simulate real-time updates
    const interval = setInterval(() => {
      setDriverLocation(prev => prev ? {
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      } : null);
    }, 10000);

    return () => clearInterval(interval);
  }, [bookingId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pickup_completed': return 'bg-blue-100 text-blue-800';
      case 'in_transit': return 'bg-orange-100 text-orange-800';
      case 'delivery_started': return 'bg-purple-100 text-purple-800';
      case 'delivery_completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'pickup_started':
      case 'pickup_completed':
        return <Package className="h-5 w-5" />;
      case 'in_transit':
        return <Truck className="h-5 w-5" />;
      case 'delivery_started':
      case 'delivery_completed':
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  

  if (!booking) {
    return (
      <Layout title="Loading...">
        <div className="flex justify-center items-center min-h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={`Track Delivery #${booking.id.slice(-6)}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Delivery #{booking.id.slice(-6)}
              </h1>
              <p className="text-slate-600">
                {booking.quantity} {booking.unit} of {booking.material_type}
              </p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                In Transit
              </span>
              <p className="text-sm text-slate-600 mt-2">ETA: {eta}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Pickup</span>
              <span className="text-sm text-slate-600">In Transit</span>
              <span className="text-sm text-slate-600">Delivery</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-orange-600 h-2 rounded-full transition-all duration-1000" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Live Map Placeholder */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center space-x-2">
                  <Navigation className="h-5 w-5 text-orange-600" />
                  <span>Live Location</span>
                </h2>
              </div>
              
              {/* Map Placeholder */}
              <div className="h-96 bg-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 font-medium">Interactive Map</p>
                    <p className="text-slate-500 text-sm">Live GPS tracking would appear here</p>
                  </div>
                </div>
                
                {/* Mock truck marker */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-orange-600 text-white p-2 rounded-full shadow-lg animate-pulse">
                    <Truck className="h-6 w-6" />
                  </div>
                </div>
                
                {/* Route line */}
                <svg className="absolute inset-0 w-full h-full">
                  <path
                    d="M 20,350 Q 200,100 380,50"
                    stroke="#f97316"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                    className="animate-pulse"
                  />
                </svg>
              </div>
              
              <div className="p-6 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-600">Current Location</p>
                    <p className="font-medium text-slate-900">
                      {driverLocation ? `${driverLocation.lat.toFixed(4)}, ${driverLocation.lng.toFixed(4)}` : 'Loading...'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-600">Distance Remaining</p>
                    <p className="font-medium text-slate-900">2.3 miles</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Timeline */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Delivery Timeline</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {trackingEvents.map((event) => (
                    <div key={event.id} className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(event.event_type)}`}>
                        {getEventIcon(event.event_type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-slate-900">
                            {event.event_type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </p>
                          <p className="text-sm text-slate-500">
                            {formatTime(event.timestamp)}
                          </p>
                        </div>
                        {event.notes && (
                          <p className="text-sm text-slate-600 mt-1">{event.notes}</p>
                        )}
                        {event.lat && event.lng && (
                          <p className="text-xs text-slate-500 mt-1">
                            Location: {event.lat.toFixed(4)}, {event.lng.toFixed(4)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Future events */}
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-slate-300 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-500">Delivery Complete</p>
                      <p className="text-sm text-slate-400">Expected: {formatTime(booking.estimated_delivery)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Delivery Details */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Delivery Details</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600">Material</p>
                  <p className="font-medium text-slate-900">
                    {booking.quantity} {booking.unit} of {booking.material_type}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-slate-600">Pickup Location</p>
                  <p className="font-medium text-slate-900">{booking.pickup_address}</p>
                  <p className="text-xs text-slate-500">
                    Picked up: {booking.actual_pickup ? formatTime(booking.actual_pickup) : 'Pending'}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-slate-600">Delivery Location</p>
                  <p className="font-medium text-slate-900">{booking.delivery_address}</p>
                  <p className="text-xs text-slate-500">
                    ETA: {formatTime(booking.estimated_delivery)}
                  </p>
                </div>

                {booking.special_instructions && (
                  <div>
                    <p className="text-sm text-slate-600">Special Instructions</p>
                    <p className="font-medium text-slate-900 text-sm">
                      {booking.special_instructions}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Driver Information */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Driver Information</h3>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-slate-500" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Mike Johnson</p>
                  <p className="text-sm text-slate-600">Truck #247</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <span className="text-sm text-slate-600">Rating:</span>
                    <span className="text-sm font-medium text-slate-900">4.8/5 ⭐</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center justify-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Call Driver</span>
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Send Message
                </button>
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Vehicle Information</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Vehicle Type</span>
                  <span className="font-medium text-slate-900">Dump Truck</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">License Plate</span>
                  <span className="font-medium text-slate-900">ABC-1234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Capacity</span>
                  <span className="font-medium text-slate-900">25 tons</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Load Weight</span>
                  <span className="font-medium text-slate-900">15.2 tons</span>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Need Help?</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center justify-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Emergency Contact</span>
                </button>
                <button className="w-full bg-slate-100 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
