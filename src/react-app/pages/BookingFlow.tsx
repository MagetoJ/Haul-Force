import { useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Clock, Truck, CreditCard, CheckCircle } from 'lucide-react';
import Layout from '@/react-app/components/Layout';
import { useUser } from '@/react-app/hooks/useUser';
import type { QuoteRequest, QuoteResponse, MaterialType } from '@/shared/types';

type BookingStep = 'details' | 'quote' | 'confirmation' | 'payment' | 'success';

export default function BookingFlow() {
  const { } = useUser();
  const [currentStep, setCurrentStep] = useState<BookingStep>('details');
  const [loading, setLoading] = useState(false);
  const [quoteData, setQuoteData] = useState<QuoteResponse | null>(null);
  
  const [formData, setFormData] = useState<QuoteRequest>({
    material_type: 'gravel',
    quantity: 0,
    unit: 'tons',
    pickup_address: '',
    delivery_address: '',
    pickup_lat: 0,
    pickup_lng: 0,
    delivery_lat: 0,
    delivery_lng: 0,
    scheduled_pickup: '',
    special_instructions: '',
  });

  const materialTypes: { value: MaterialType; label: string; description: string }[] = [
    { value: 'sand', label: 'Sand', description: 'Construction sand, fine aggregate' },
    { value: 'gravel', label: 'Gravel', description: 'Crushed stone, coarse aggregate' },
    { value: 'concrete', label: 'Concrete', description: 'Ready-mix concrete' },
    { value: 'asphalt', label: 'Asphalt', description: 'Hot mix asphalt, paving material' },
    { value: 'dirt', label: 'Dirt/Soil', description: 'Fill dirt, topsoil' },
    { value: 'mulch', label: 'Mulch', description: 'Wood chips, landscaping mulch' },
    { value: 'stone', label: 'Stone', description: 'Decorative stone, boulders' },
    { value: 'other', label: 'Other', description: 'Custom material type' },
  ];

  const units = ['tons', 'cubic yards', 'cubic feet', 'loads'];

  const handleInputChange = (field: keyof QuoteRequest, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGetQuote = async () => {
    setLoading(true);
    
    // Simulate API call for quote
    setTimeout(() => {
      const basePrice = formData.quantity * (formData.material_type === 'concrete' ? 45 : 30);
      const distance = 10; // Mock distance calculation
      const quote: QuoteResponse = {
        estimated_price: basePrice + (distance * 2),
        estimated_duration: 120 + (distance * 5),
        available_drivers: Math.floor(Math.random() * 5) + 1,
        quote_expires_at: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes from now
      };
      
      setQuoteData(quote);
      setCurrentStep('quote');
      setLoading(false);
    }, 2000);
  };

  const handleConfirmBooking = () => {
    setCurrentStep('payment');
  };

  const handlePayment = () => {
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setCurrentStep('success');
      setLoading(false);
    }, 3000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const steps = [
    { id: 'details', label: 'Delivery Details' },
    { id: 'quote', label: 'Get Quote' },
    { id: 'confirmation', label: 'Confirm' },
    { id: 'payment', label: 'Payment' },
    { id: 'success', label: 'Complete' },
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <Layout title="Book a Truck">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium ${
                  index <= currentStepIndex
                    ? 'bg-orange-600 border-orange-600 text-white'
                    : 'bg-white border-slate-300 text-slate-500'
                }`}>
                  {index < currentStepIndex ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  index <= currentStepIndex ? 'text-orange-600' : 'text-slate-500'
                }`}>
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div className={`ml-4 h-0.5 w-12 ${
                    index < currentStepIndex ? 'bg-orange-600' : 'bg-slate-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          {/* Step 1: Delivery Details */}
          {currentStep === 'details' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Delivery Details</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Material Type
                  </label>
                  <select
                    value={formData.material_type}
                    onChange={(e) => handleInputChange('material_type', e.target.value as MaterialType)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {materialTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label} - {type.description}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', parseFloat(e.target.value) || 0)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="0"
                      min="0"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Unit
                    </label>
                    <select
                      value={formData.unit}
                      onChange={(e) => handleInputChange('unit', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      {units.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Pickup Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      value={formData.pickup_address}
                      onChange={(e) => handleInputChange('pickup_address', e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter pickup location"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      value={formData.delivery_address}
                      onChange={(e) => handleInputChange('delivery_address', e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter delivery location"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Pickup Date & Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <input
                      type="datetime-local"
                      value={formData.scheduled_pickup}
                      onChange={(e) => handleInputChange('scheduled_pickup', e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    value={formData.special_instructions}
                    onChange={(e) => handleInputChange('special_instructions', e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    rows={3}
                    placeholder="Gate codes, contact information, special requirements..."
                  />
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={handleGetQuote}
                  disabled={!formData.material_type || !formData.quantity || !formData.pickup_address || !formData.delivery_address || !formData.scheduled_pickup || loading}
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Getting Quote...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Quote Display */}
          {currentStep === 'quote' && quoteData && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Quote</h2>
              
              <div className="bg-slate-50 rounded-lg p-6 mb-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-lg">
                      <div className="p-2 bg-green-100 rounded-lg inline-block mb-2">
                        <Truck className="h-6 w-6 text-green-600" />
                      </div>
                      <p className="text-sm text-slate-600">Estimated Price</p>
                      <p className="text-2xl font-bold text-slate-900">{formatCurrency(quoteData.estimated_price)}</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-lg">
                      <div className="p-2 bg-blue-100 rounded-lg inline-block mb-2">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                      <p className="text-sm text-slate-600">Estimated Duration</p>
                      <p className="text-2xl font-bold text-slate-900">{formatDuration(quoteData.estimated_duration)}</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-lg">
                      <div className="p-2 bg-purple-100 rounded-lg inline-block mb-2">
                        <CheckCircle className="h-6 w-6 text-purple-600" />
                      </div>
                      <p className="text-sm text-slate-600">Available Drivers</p>
                      <p className="text-2xl font-bold text-slate-900">{quoteData.available_drivers}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <p className="text-amber-800">
                  <strong>Quote expires at:</strong> {new Date(quoteData.quote_expires_at).toLocaleString()}
                </p>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep('details')}
                  className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center space-x-2"
                >
                  <span>Confirm Booking</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {currentStep === 'payment' && quoteData && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Payment</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Order Summary</h3>
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Material</span>
                      <span className="font-medium text-slate-900">
                        {formData.quantity} {formData.unit} {formData.material_type}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Pickup</span>
                      <span className="font-medium text-slate-900 text-right">
                        {formData.pickup_address}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Delivery</span>
                      <span className="font-medium text-slate-900 text-right">
                        {formData.delivery_address}
                      </span>
                    </div>
                    <div className="border-t border-slate-200 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-semibold text-slate-900">Total</span>
                        <span className="text-lg font-bold text-slate-900">
                          {formatCurrency(quoteData.estimated_price)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Payment Method</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="123"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep('quote')}
                  className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      <span>Complete Payment</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {currentStep === 'success' && (
            <div className="p-8 text-center">
              <div className="mb-6">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
                <p className="text-slate-600">Your truck delivery has been successfully booked.</p>
              </div>

              <div className="bg-slate-50 rounded-lg p-6 mb-6 text-left max-w-md mx-auto">
                <h3 className="font-semibold text-slate-900 mb-3">Booking Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Booking ID:</span>
                    <span className="font-medium text-slate-900">#BK-{Date.now().toString().slice(-6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Material:</span>
                    <span className="font-medium text-slate-900">
                      {formData.quantity} {formData.unit} {formData.material_type}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Pickup:</span>
                    <span className="font-medium text-slate-900">
                      {new Date(formData.scheduled_pickup).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/client"
                  className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                >
                  View Dashboard
                </a>
                <button
                  onClick={() => {
                    setCurrentStep('details');
                    setFormData({
                      material_type: 'gravel',
                      quantity: 0,
                      unit: 'tons',
                      pickup_address: '',
                      delivery_address: '',
                      pickup_lat: 0,
                      pickup_lng: 0,
                      delivery_lat: 0,
                      delivery_lng: 0,
                      scheduled_pickup: '',
                      special_instructions: '',
                    });
                    setQuoteData(null);
                  }}
                  className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                >
                  Book Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
