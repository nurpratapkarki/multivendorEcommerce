# Django Backend Models - Multi-Vendor E-Commerce

## Overview
Complete Django models specification for the multi-vendor e-commerce platform. This document defines all database models, relationships, and API endpoints needed to support the React frontend.

**Frontend Types Location**: `src/types/index.ts`  
**Mock API Services**: `src/services/api/`  
**API Client**: `src/services/apiClient.ts` (supports mock/real backend toggle)

---

## Core Models

### 1. User (Abstract)
- username
- email
- password
- role (choices: customer, vendor, admin)
- is_active
- date_joined
- Profile fields (name, avatar, etc.)

### 2. Customer (Profile)
- FK to User
- addresses (OneToMany: Address)
- wishlist (ManyToMany: Product)
- recently_viewed (ManyToMany: Product)
- phone
- notifications (OneToMany: Notification)

### 3. Vendor (Profile)
- FK to User
- business_name
- business_type
- description
- email
- phone
- address
- city, state, zip_code
- documents (FileField: business license, tax ID, etc.)
- store_logo
- is_approved
- products (OneToMany: Product)
- orders (OneToMany: Order)
- refund_policy, shipping_policy
- analytics (sales, revenue, etc.)

### 4. Product
- FK to Vendor
- name
- description
- category (FK: Category)
- price
- discount_price
- stock
- images (OneToMany: ProductImage)
- is_active
- created_at, updated_at
- tags
- rating (calculated)
- reviews (OneToMany: Review)

### 5. Category
- name
- description
- image
- parent (self-FK for nested categories)

### 6. ProductImage
- FK to Product
- image
- alt_text

### 7. Cart
- FK to Customer
- items (OneToMany: CartItem)
- created_at, updated_at

### 8. CartItem
- FK to Cart
- FK to Product
- quantity

### 9. Order
- FK to Customer
- FK to Vendor
- order_items (OneToMany: OrderItem)
- status (choices: pending, paid, shipped, delivered, cancelled, refunded, returned)
- total_price
- shipping_address (FK: Address)
- payment_method (FK: PaymentMethod)
- tracking_number
- created_at, updated_at
- refund_request (FK: RefundRequest)
- return_request (FK: ReturnRequest)

### 10. OrderItem
- FK to Order
- FK to Product
- quantity
- price

### 11. Address
- FK to Customer
- street
- city
- state
- zip_code
- country
- is_default

### 12. PaymentMethod
- FK to Customer or Vendor
- type (choices: card, bank_transfer, cod, etc.)
- details (encrypted)

### 13. Review
- FK to Product
- FK to Customer
- rating
- comment
- created_at

### 14. Notification
- FK to User
- message
- type (order, promo, system, etc.)
- is_read
- created_at

### 15. RefundRequest
- FK to Order
- reason
- status
- created_at, updated_at

### 16. ReturnRequest
- FK to Order
- reason
- status
- created_at, updated_at

### 17. FAQ, Policy, Contact
- For static pages, use a simple model or serve from settings.

---

## Backend Features
- Authentication & Authorization: JWT/session, role-based access
- Vendor Application & Approval: signup, document upload, admin approval
- Product Management: CRUD, bulk upload, image management
- Order Management: cart, checkout, tracking, returns/refunds
- Payment Integration: Stripe/PayPal, payment status
- Review & Rating System
- Wishlist & Recently Viewed
- Notifications: real-time/email
- Admin Dashboard: manage users, vendors, products, orders, reports
- Analytics: sales, revenue, product performance
- Policies & Static Content
- Multi-tenancy: vendor isolation, store pages

---

## Relationships Overview
- User (abstract) → Customer, Vendor, Admin (roles)
- Customer → Address, Cart, Wishlist, Orders, Notifications
- Vendor → Products, Orders, Analytics, Policies
- Product → Category, Images, Reviews
- Order → Customer, Vendor, OrderItems, Refund/Return Requests
- Cart → CartItems → Products

---

## Future Extensions
- Multi-language and multi-currency support
- Promotions, coupons, and discounts
- Inventory management
- Vendor subscription plans
- Messaging between customer and vendor
- Advanced analytics and reporting

---

**This planning document should guide your Django backend development to match your React frontend features and future scalability.**
