/**
 * API Service Entry Point
 * 
 * Usage:
 * 
 * // Import the API service
 * import { api } from '@/services/api';
 * 
 * // Use in components
 * const products = await api.products.getAll();
 * const product = await api.products.getById('123');
 * await api.products.create(newProduct);
 * await api.products.update('123', updates);
 * await api.products.patch('123', { price: 99.99 });
 * await api.products.delete('123');
 * 
 * // Orders
 * const orders = await api.orders.getAll({ vendorId: '1' });
 * await api.orders.updateStatus('ORD-001', 'shipped');
 * 
 * // Vendors
 * const stats = await api.vendors.getStats('1');
 * const profile = await api.vendors.getProfile('1');
 * 
 * // Admin
 * const vendors = await api.admin.getVendors({ status: 'pending' });
 * await api.admin.approveVendor('1');
 * 
 * // To switch from mock to real API:
 * import { apiClient } from '@/services/api/apiClient';
 * apiClient.setMockMode(false);
 */

export { api, default } from './services';
export { apiClient } from './apiClient';
export * from './mockData';
