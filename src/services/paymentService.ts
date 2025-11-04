interface InitiateMpesaPaymentRequest {
  phone: string;
  amount: number;
  orderId: string;
}

interface PaymentResponse {
  success: boolean;
  message: string;
  transactionId?: string;
}

interface CheckPaymentStatusRequest {
  transactionId: string;
}

interface PaymentStatusResponse {
  status: 'pending' | 'success' | 'failed';
  message: string;
}

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

export const initiateMpesaPayment = async (request: InitiateMpesaPaymentRequest): Promise<PaymentResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/payments/initiate-mpesa`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PaymentResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error initiating M-PESA payment:', error);
    return {
      success: false,
      message: 'Failed to initiate payment. Please try again.',
    };
  }
};

export const checkPaymentStatus = async (request: CheckPaymentStatusRequest): Promise<PaymentStatusResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/payments/status/${request.transactionId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PaymentStatusResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error checking payment status:', error);
    return {
      status: 'failed',
      message: 'Failed to check payment status.',
    };
  }
};
