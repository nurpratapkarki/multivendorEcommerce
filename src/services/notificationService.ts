/**
 * Notification Service
 * Handles sending notifications to users (email, in-app, etc.)
 */

export interface NotificationPayload {
  type: 'vendor_approved' | 'vendor_rejected' | 'order_status' | 'return_request' | 'system';
  recipientEmail: string;
  recipientName: string;
  subject: string;
  message: string;
  data?: Record<string, any>;
}

/**
 * Send email notification
 */
export const sendEmailNotification = async (payload: NotificationPayload): Promise<void> => {
  try {
    // In production, this would call your backend email service
    // For now, we'll log it and show a toast
    console.log('📧 Email Notification:', {
      to: payload.recipientEmail,
      subject: payload.subject,
      message: payload.message,
      type: payload.type,
    });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    // In production:
    // const response = await postReq('notifications/email', payload);
    // if (!response.success) throw new Error('Failed to send email');
  } catch (error) {
    console.error('Failed to send email notification:', error);
    throw error;
  }
};

/**
 * Send vendor approval notification
 */
export const sendVendorApprovalNotification = async (
  vendorEmail: string,
  vendorName: string,
  businessName: string
): Promise<void> => {
  const payload: NotificationPayload = {
    type: 'vendor_approved',
    recipientEmail: vendorEmail,
    recipientName: vendorName,
    subject: `Your vendor application for ${businessName} has been approved!`,
    message: `
Congratulations! Your vendor application has been approved.

Business Name: ${businessName}
Status: Active

You can now start selling on MarketHub. Log in to your vendor dashboard to:
- Add products
- Manage orders
- View analytics
- Update store settings

Welcome to MarketHub!
    `,
    data: {
      businessName,
      vendorEmail,
    },
  };

  await sendEmailNotification(payload);
};

/**
 * Send vendor rejection notification
 */
export const sendVendorRejectionNotification = async (
  vendorEmail: string,
  vendorName: string,
  businessName: string,
  reason?: string
): Promise<void> => {
  const payload: NotificationPayload = {
    type: 'vendor_rejected',
    recipientEmail: vendorEmail,
    recipientName: vendorName,
    subject: `Your vendor application for ${businessName} requires attention`,
    message: `
We have reviewed your vendor application for ${businessName}.

Unfortunately, we are unable to approve your application at this time.
${reason ? `Reason: ${reason}` : 'Please review your application and try again.'}

You can reapply after addressing any issues. If you have questions, please contact our support team.

Best regards,
MarketHub Team
    `,
    data: {
      businessName,
      vendorEmail,
      reason,
    },
  };

  await sendEmailNotification(payload);
};

/**
 * Send order status notification
 */
export const sendOrderStatusNotification = async (
  customerEmail: string,
  customerName: string,
  orderId: string,
  status: string
): Promise<void> => {
  const statusMessages: Record<string, string> = {
    pending: 'Your order has been received and is being processed.',
    confirmed: 'Your order has been confirmed.',
    packed: 'Your order is being packed.',
    shipped: 'Your order has been shipped!',
    delivered: 'Your order has been delivered.',
    cancelled: 'Your order has been cancelled.',
  };

  const payload: NotificationPayload = {
    type: 'order_status',
    recipientEmail: customerEmail,
    recipientName: customerName,
    subject: `Order #${orderId} - ${status.toUpperCase()}`,
    message: `
Hi ${customerName},

${statusMessages[status] || 'Your order status has been updated.'}

Order ID: ${orderId}
Status: ${status.toUpperCase()}

Track your order: https://markethub.com/orders/${orderId}/track

Thank you for shopping with MarketHub!
    `,
    data: {
      orderId,
      status,
    },
  };

  await sendEmailNotification(payload);
};

/**
 * Send return request notification
 */
export const sendReturnRequestNotification = async (
  vendorEmail: string,
  vendorName: string,
  orderId: string,
  reason: string
): Promise<void> => {
  const payload: NotificationPayload = {
    type: 'return_request',
    recipientEmail: vendorEmail,
    recipientName: vendorName,
    subject: `New Return Request for Order #${orderId}`,
    message: `
A customer has requested a return for order #${orderId}.

Reason: ${reason}

Please review the return request in your vendor dashboard and take appropriate action.

Order ID: ${orderId}
    `,
    data: {
      orderId,
      reason,
    },
  };

  await sendEmailNotification(payload);
};

export default {
  sendEmailNotification,
  sendVendorApprovalNotification,
  sendVendorRejectionNotification,
  sendOrderStatusNotification,
  sendReturnRequestNotification,
};

