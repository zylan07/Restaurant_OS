import { z } from 'zod';

export const restaurantSchema = z.object({
  name: z.string().min(2, 'Restaurant name must be at least 2 characters'),
  slug: z.string().min(2, 'Slug must be at least 2 characters').regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  email: z.string().email('Invalid email address format').optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zipCode: z.string().optional(),
    country: z.string().optional(),
  }).optional(),
  cuisine: z.string().optional(),
  logo: z.string().optional(),
  coverImage: z.string().optional(),
  openingHours: z.string().optional(),
  isActive: z.boolean().default(true),
});

export const tableSchema = z.object({
  tableNumber: z.string().min(1, 'Table number or code is required'),
  capacity: z.coerce.number().min(1, 'Capacity must be at least 1 person'),
  status: z.enum(['Available', 'Occupied', 'Reserved', 'Maintenance']).default('Available'),
  location: z.enum(['Indoor', 'Outdoor', 'Patio', 'Bar', 'VIP']).default('Indoor'),
});

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name must be at least 2 characters'),
  description: z.string().optional(),
  displayOrder: z.coerce.number().min(0).default(1),
  isActive: z.boolean().default(true),
});

export const menuItemSchema = z.object({
  name: z.string().min(2, 'Menu item name must be at least 2 characters'),
  description: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be 0 or greater'),
  category: z.string().min(1, 'Please select a menu category'),
  image: z.string().optional(),
  isAvailable: z.boolean().default(true),
  preparationTime: z.coerce.number().optional(),
});
