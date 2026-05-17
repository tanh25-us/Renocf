/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  employees: number;
  revenue: number;
  status: 'active' | 'inactive';
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  description?: string;
}

export interface Order {
  id: string;
  customerName: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  timestamp: string;
  branchId: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  points: number;
  tier: 'Bạc' | 'Vàng' | 'Kim Cương';
  totalSpent: number;
}
