import React, { useEffect } from 'react';
import axios from 'axios';

function Payment() {
  const initiatePayment = async () => {
    const orderId = `order_${Date.now()}`;
    const orderAmount = '1.00'; // Replace with the actual price for your service
    const customerEmail = 'customer@example.com';
    const customerPhone = '9876543210';

    try {
      // Request token from your backend
      const response = await axios.post('http://localhost:3000/generate-token', {
        orderId,
        orderAmount,
        customerEmail,
        customerPhone,
      });

      const { cftoken } = response.data;

      if (cftoken) {
        // Initialize the Cashfree drop-in payment widget
        const cashfree = new window.Cashfree();
        cashfree.initialiseDropin(document.getElementById('cashfree-dropin'), {
          orderToken: cftoken,
          orderId,
          orderAmount,
          orderCurrency: 'INR',
          customerEmail,
          customerPhone,
          notifyUrl: '', // Optional: Provide a webhook URL for payment updates
          onSuccess: (data) => {
            console.log('Payment Successful:', data);
            alert('Payment Successful');
          },
          onFailure: (data) => {
            console.error('Payment Failed:', data);
            alert('Payment Failed');
          },
        });
      } else {
        alert('Failed to fetch payment token');
      }
    } catch (error) {
      console.error('Error initiating payment:', error.message);
    }
  };

  useEffect(() => {
    initiatePayment(); // Automatically start payment process when component mounts
  }, []);

  return <div id="cashfree-dropin" style={{ marginTop: '20px' }}></div>;
}

export default Payment;
