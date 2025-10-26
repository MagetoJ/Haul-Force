import { useState } from 'react';
import { Truck, Mail, Lock, Phone, Eye, EyeOff, CheckCircle, ArrowRight, Upload, Calendar } from 'lucide-react';
import { useUser } from '@/react-app/hooks/useUser';
import Layout from '@/react-app/components/Layout';
import type { VehicleType } from '@/shared/types';

export default function DriverRegistration() {
  const { updateUser } = useUser();
  const [currentStep, setCurrentStep] = useState<'personal' | 'license' | 'vehicle' | 'documents' | 'verification' | 'success'>('personal');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
    
    // License Information
    cdlNumber: '',
    cdlState: '',
    cdlExpiry: '',
    cdlClass: 'class_a',
    endorsements: [] as string[],
    
    // Vehicle Information
    vehicleType: 'dump_truck' as VehicleType,
    vehicleCapacity: 0,
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    licensePlate: '',
    vinNumber: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
    
    // Documents
    cdlDocument: null as File | null,
    insuranceDocument: null as File | null,
    vehicleRegistration: null as File | null,
    
    // Verification
    acceptTerms: false,
    backgroundCheckConsent: false,
    marketingOptIn: false,
  });

  const vehicleTypes = [
    { value: 'dump_truck', label: 'Dump Truck', description: 'Standard dump truck for loose materials' },
    { value: 'flatbed', label: 'Flatbed Truck', description: 'Open flatbed for equipment and materials' },
    { value: 'box_truck', label: 'Box Truck', description: 'Enclosed box truck for protected cargo' },
    { value: 'semi_trailer', label: 'Semi-Trailer', description: 'Large capacity semi-truck and trailer' },
    { value: 'concrete_mixer', label: 'Concrete Mixer', description: 'Specialized concrete mixing truck' },
  ];

  const cdlClasses = [
    { value: 'class_a', label: 'Class A CDL', description: 'Combination vehicles over 26,000 lbs' },
    { value: 'class_b', label: 'Class B CDL', description: 'Large trucks over 26,000 lbs' },
    { value: 'class_c', label: 'Class C CDL', description: 'Small hazmat vehicles' },
  ];

  const endorsements = [
    { value: 'hazmat', label: 'Hazmat (H)' },
    { value: 'passenger', label: 'Passenger (P)' },
    { value: 'school_bus', label: 'School Bus (S)' },
    { value: 'double_triple', label: 'Double/Triple (T)' },
    { value: 'tank_vehicle', label: 'Tank Vehicle (N)' },
  ];

  const states = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ];

  const handleInputChange = (field: string, value: string | boolean | number | File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEndorsementChange = (endorsement: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      endorsements: checked 
        ? [...prev.endorsements, endorsement]
        : prev.endorsements.filter(e => e !== endorsement)
    }));
  };

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: file,
    }));
  };

  const validateStep = (step: string) => {
    switch (step) {
      case 'personal':
        return formData.firstName && formData.lastName && formData.email && formData.phone && 
               formData.address && formData.dateOfBirth && formData.password && 
               formData.confirmPassword && formData.password === formData.confirmPassword;
      case 'license':
        return formData.cdlNumber && formData.cdlState && formData.cdlExpiry && formData.cdlClass;
      case 'vehicle':
        return formData.vehicleType && formData.vehicleCapacity && formData.vehicleMake && 
               formData.vehicleModel && formData.vehicleYear && formData.licensePlate && 
               formData.insuranceProvider && formData.insurancePolicyNumber;
      case 'documents':
        return formData.cdlDocument && formData.insuranceDocument && formData.vehicleRegistration;
      case 'verification':
        return formData.acceptTerms && formData.backgroundCheckConsent;
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    const stepOrder: (typeof currentStep)[] = ['personal', 'license', 'vehicle', 'documents', 'verification', 'success'];
    const currentIndex = stepOrder.indexOf(currentStep);
    
    if (currentIndex < stepOrder.length - 1) {
      if (currentStep === 'verification') {
        handleSubmit();
      } else {
        setCurrentStep(stepOrder[currentIndex + 1]);
      }
    }
  };

  const handlePrevStep = () => {
    const stepOrder: (typeof currentStep)[] = ['personal', 'license', 'vehicle', 'documents', 'verification', 'success'];
    const currentIndex = stepOrder.indexOf(currentStep);
    
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newUser = {
        id: Date.now().toString(),
        email: formData.email,
        name: `${formData.firstName} ${formData.lastName}`,
        role: 'driver' as const,
        company: 'Independent Driver',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      updateUser(newUser);
      setCurrentStep('success');
      setLoading(false);
    }, 3000);
  };

  const steps = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'license', label: 'CDL License' },
    { id: 'vehicle', label: 'Vehicle Info' },
    { id: 'documents', label: 'Documents' },
    { id: 'verification', label: 'Verification' },
    { id: 'success', label: 'Complete' },
  ];

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Join HaulForce as a Driver</h1>
            <p className="text-slate-300">Start earning with reliable construction deliveries</p>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4 overflow-x-auto">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-shrink-0">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium ${
                    index <= currentStepIndex
                      ? 'bg-orange-600 border-orange-600 text-white'
                      : 'bg-slate-700 border-slate-600 text-slate-400'
                  }`}>
                    {index < currentStepIndex ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className={`ml-2 text-xs font-medium hidden sm:block ${
                    index <= currentStepIndex ? 'text-orange-400' : 'text-slate-500'
                  }`}>
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`ml-4 h-0.5 w-8 flex-shrink-0 ${
                      index < currentStepIndex ? 'bg-orange-600' : 'bg-slate-600'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Personal Information Step */}
            {currentStep === 'personal' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Personal Information</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="John"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Home Address *
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      rows={2}
                      placeholder="123 Main St, City, State 12345"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Date of Birth *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        max={new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <input
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="••••••••"
                        />
                      </div>
                      {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                        <p className="text-red-600 text-sm mt-1">Passwords do not match</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep('personal')}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* CDL License Step */}
            {currentStep === 'license' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">CDL License Information</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        CDL Number *
                      </label>
                      <input
                        type="text"
                        value={formData.cdlNumber}
                        onChange={(e) => handleInputChange('cdlNumber', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="CDL123456789"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Issuing State *
                      </label>
                      <select
                        value={formData.cdlState}
                        onChange={(e) => handleInputChange('cdlState', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">Select State</option>
                        {states.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        CDL Class *
                      </label>
                      <select
                        value={formData.cdlClass}
                        onChange={(e) => handleInputChange('cdlClass', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        {cdlClasses.map((cdlClass) => (
                          <option key={cdlClass.value} value={cdlClass.value}>
                            {cdlClass.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="date"
                        value={formData.cdlExpiry}
                        onChange={(e) => handleInputChange('cdlExpiry', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">
                      Endorsements (Optional)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {endorsements.map((endorsement) => (
                        <label key={endorsement.value} className="flex items-center space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.endorsements.includes(endorsement.value)}
                            onChange={(e) => handleEndorsementChange(endorsement.value, e.target.checked)}
                            className="w-4 h-4 text-orange-600 bg-white border-slate-300 rounded focus:ring-orange-500"
                          />
                          <span className="text-sm text-slate-700">{endorsement.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep('license')}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Vehicle Information Step */}
            {currentStep === 'vehicle' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Vehicle Information</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Vehicle Type *
                    </label>
                    <select
                      value={formData.vehicleType}
                      onChange={(e) => handleInputChange('vehicleType', e.target.value as VehicleType)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      {vehicleTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label} - {type.description}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Make *
                      </label>
                      <input
                        type="text"
                        value={formData.vehicleMake}
                        onChange={(e) => handleInputChange('vehicleMake', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Peterbilt"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Model *
                      </label>
                      <input
                        type="text"
                        value={formData.vehicleModel}
                        onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="379"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Year *
                      </label>
                      <input
                        type="number"
                        value={formData.vehicleYear}
                        onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="2020"
                        min="1990"
                        max={new Date().getFullYear() + 1}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        License Plate *
                      </label>
                      <input
                        type="text"
                        value={formData.licensePlate}
                        onChange={(e) => handleInputChange('licensePlate', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="ABC-1234"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Capacity (tons) *
                      </label>
                      <input
                        type="number"
                        value={formData.vehicleCapacity}
                        onChange={(e) => handleInputChange('vehicleCapacity', parseFloat(e.target.value) || 0)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="25"
                        min="1"
                        step="0.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      VIN Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.vinNumber}
                      onChange={(e) => handleInputChange('vinNumber', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="1HGBH41JXMN109186"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Insurance Provider *
                      </label>
                      <input
                        type="text"
                        value={formData.insuranceProvider}
                        onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="Progressive Commercial"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Policy Number *
                      </label>
                      <input
                        type="text"
                        value={formData.insurancePolicyNumber}
                        onChange={(e) => handleInputChange('insurancePolicyNumber', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="POL123456789"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep('vehicle')}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Documents Step */}
            {currentStep === 'documents' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Required Documents</h2>
                
                <div className="space-y-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-amber-800 text-sm">
                      Please upload clear, readable photos or scans of your documents. All documents will be verified as part of the approval process.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      CDL License (Front & Back) *
                    </label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-orange-500 transition-colors">
                      <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600 mb-2">
                        {formData.cdlDocument ? formData.cdlDocument.name : 'Click to upload or drag and drop'}
                      </p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload('cdlDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="cdl-upload"
                      />
                      <label
                        htmlFor="cdl-upload"
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium cursor-pointer"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Vehicle Insurance Certificate *
                    </label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-orange-500 transition-colors">
                      <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600 mb-2">
                        {formData.insuranceDocument ? formData.insuranceDocument.name : 'Click to upload or drag and drop'}
                      </p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload('insuranceDocument', e.target.files?.[0] || null)}
                        className="hidden"
                        id="insurance-upload"
                      />
                      <label
                        htmlFor="insurance-upload"
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium cursor-pointer"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Vehicle Registration *
                    </label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-orange-500 transition-colors">
                      <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600 mb-2">
                        {formData.vehicleRegistration ? formData.vehicleRegistration.name : 'Click to upload or drag and drop'}
                      </p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload('vehicleRegistration', e.target.files?.[0] || null)}
                        className="hidden"
                        id="registration-upload"
                      />
                      <label
                        htmlFor="registration-upload"
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium cursor-pointer"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep('documents')}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Verification Step */}
            {currentStep === 'verification' && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Terms & Verification</h2>
                
                <div className="space-y-6">
                  <div className="bg-slate-50 rounded-lg p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Application Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Name:</span>
                        <span className="font-medium text-slate-900">{formData.firstName} {formData.lastName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Email:</span>
                        <span className="font-medium text-slate-900">{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">CDL:</span>
                        <span className="font-medium text-slate-900">{formData.cdlNumber} ({formData.cdlState})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Vehicle:</span>
                        <span className="font-medium text-slate-900">
                          {vehicleTypes.find(v => v.value === formData.vehicleType)?.label} - {formData.vehicleCapacity} tons
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptTerms}
                        onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                        className="mt-1 w-4 h-4 text-orange-600 bg-white border-slate-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-sm text-slate-700">
                        I agree to the{' '}
                        <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">
                          Terms of Service
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">
                          Privacy Policy
                        </a>
                        . I understand that by creating an account, I am agreeing to HaulForce's platform terms and driver guidelines. *
                      </span>
                    </label>

                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.backgroundCheckConsent}
                        onChange={(e) => handleInputChange('backgroundCheckConsent', e.target.checked)}
                        className="mt-1 w-4 h-4 text-orange-600 bg-white border-slate-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-sm text-slate-700">
                        I consent to a background check and motor vehicle record review as required for driver verification. This is a standard safety requirement for all platform drivers. *
                      </span>
                    </label>

                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.marketingOptIn}
                        onChange={(e) => handleInputChange('marketingOptIn', e.target.checked)}
                        className="mt-1 w-4 h-4 text-orange-600 bg-white border-slate-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-sm text-slate-700">
                        I would like to receive updates about new delivery opportunities, platform improvements, and industry insights via email.
                      </span>
                    </label>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">What happens next?</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Document verification (1-2 business days)</li>
                      <li>• Background check processing (2-3 business days)</li>
                      <li>• Platform training and onboarding</li>
                      <li>• Account activation and first delivery opportunities</li>
                    </ul>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrevStep}
                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    disabled={!validateStep('verification') || loading}
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <CheckCircle className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Success Step */}
            {currentStep === 'success' && (
              <div className="p-8 text-center">
                <div className="mb-6">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Application Submitted!</h2>
                  <p className="text-slate-600 mb-6">
                    Thank you for applying to become a HaulForce driver. Your application is being reviewed and you'll hear from us within 3 business days.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-6 mb-6 text-left max-w-md mx-auto">
                  <h3 className="font-semibold text-slate-900 mb-3">Application ID: #{Date.now().toString().slice(-8)}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Status:</span>
                      <span className="font-medium text-orange-600">Under Review</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Submitted:</span>
                      <span className="font-medium text-slate-900">{new Date().toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Expected Response:</span>
                      <span className="font-medium text-slate-900">
                        {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/driver"
                    className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                  >
                    Go to Dashboard
                  </a>
                  <a
                    href="/"
                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                  >
                    Back to Home
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-slate-400">
              Already have an account?{' '}
              <a href="/login" className="text-orange-400 hover:text-orange-300 font-medium">
                Sign in here
              </a>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
