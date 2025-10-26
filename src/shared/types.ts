import z from "zod";

// User Types
export const UserRoleSchema = z.enum(['client', 'driver', 'admin', 'dispatcher']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  role: UserRoleSchema,
  phone: z.string().optional(),
  company: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type User = z.infer<typeof UserSchema>;

// Booking Types
export const MaterialTypeSchema = z.enum([
  'sand', 'gravel', 'concrete', 'asphalt', 'dirt', 'mulch', 'stone', 'other'
]);
export type MaterialType = z.infer<typeof MaterialTypeSchema>;

export const BookingStatusSchema = z.enum([
  'pending', 'confirmed', 'assigned', 'in_transit', 'delivered', 'cancelled'
]);
export type BookingStatus = z.infer<typeof BookingStatusSchema>;

export const BookingSchema = z.object({
  id: z.string(),
  client_id: z.string(),
  driver_id: z.string().optional(),
  material_type: MaterialTypeSchema,
  quantity: z.number(),
  unit: z.string(), // tons, cubic yards, etc.
  pickup_address: z.string(),
  delivery_address: z.string(),
  pickup_lat: z.number(),
  pickup_lng: z.number(),
  delivery_lat: z.number(),
  delivery_lng: z.number(),
  status: BookingStatusSchema,
  estimated_price: z.number(),
  final_price: z.number().optional(),
  scheduled_pickup: z.string(),
  actual_pickup: z.string().optional(),
  estimated_delivery: z.string(),
  actual_delivery: z.string().optional(),
  special_instructions: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Booking = z.infer<typeof BookingSchema>;

// Driver/Vehicle Types
export const VehicleTypeSchema = z.enum([
  'dump_truck', 'flatbed', 'box_truck', 'semi_trailer', 'concrete_mixer'
]);
export type VehicleType = z.infer<typeof VehicleTypeSchema>;

export const DriverStatusSchema = z.enum([
  'available', 'busy', 'off_duty', 'driving', 'on_break'
]);
export type DriverStatus = z.infer<typeof DriverStatusSchema>;

export const DriverSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  cdl_number: z.string(),
  cdl_expiry: z.string(),
  vehicle_type: VehicleTypeSchema,
  vehicle_capacity: z.number(),
  current_lat: z.number().optional(),
  current_lng: z.number().optional(),
  status: DriverStatusSchema,
  rating: z.number().min(0).max(5),
  total_deliveries: z.number(),
  hos_remaining: z.number(), // Hours of Service remaining
  last_dvir: z.string().optional(), // Last Driver Vehicle Inspection Report
  created_at: z.string(),
  updated_at: z.string(),
});
export type Driver = z.infer<typeof DriverSchema>;

// Tracking Types
export const TrackingEventSchema = z.object({
  id: z.string(),
  booking_id: z.string(),
  event_type: z.enum([
    'pickup_started', 'pickup_completed', 'in_transit', 'delivery_started', 'delivery_completed'
  ]),
  timestamp: z.string(),
  lat: z.number().optional(),
  lng: z.number().optional(),
  notes: z.string().optional(),
});
export type TrackingEvent = z.infer<typeof TrackingEventSchema>;

// Quote Request Types
export const QuoteRequestSchema = z.object({
  material_type: MaterialTypeSchema,
  quantity: z.number(),
  unit: z.string(),
  pickup_address: z.string(),
  delivery_address: z.string(),
  pickup_lat: z.number(),
  pickup_lng: z.number(),
  delivery_lat: z.number(),
  delivery_lng: z.number(),
  scheduled_pickup: z.string(),
  special_instructions: z.string().optional(),
});
export type QuoteRequest = z.infer<typeof QuoteRequestSchema>;

export const QuoteResponseSchema = z.object({
  estimated_price: z.number(),
  estimated_duration: z.number(), // minutes
  available_drivers: z.number(),
  quote_expires_at: z.string(),
});
export type QuoteResponse = z.infer<typeof QuoteResponseSchema>;
