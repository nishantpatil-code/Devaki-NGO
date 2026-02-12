// import axios from 'axios';
// import { API_URI } from './UtilityData/constants';

const PaymentService = {
  initiatePayment: async (amount, planDetails = {}) => {
    try {
      console.log('Initiating payment for amount:', amount, 'with plan details:', planDetails);
      // console.log('API_URI', API_URI);

      // const response = await axios.post(`${API_URI}api/add-payment`, { amount });
      // const order = response.data;
      // Hardcoded order for testing
      const order = {
        id: 'order_dummy_' + Date.now(),
        currency: 'INR',
        amount: amount * 100 // Convert to paise
      };

      console.log('Order Created (Hardcoded):', order);

      if (!order || !order.id) {
        throw new Error('Failed to create order ID from backend');
      }

      const options = {
        description: planDetails.title || 'Subscription Plan',
        image: 'https://devakifoundation.in/logo.png',
        currency: order.currency || 'INR',
        key: 'rzp_test_1DP5mmOlF5G5ag',
        amount: parseInt(order.amount, 10), // Enforce integer
        name: 'Devaki Foundation',  
        order_id: order.id,
        prefill: {
          email: planDetails.email || '',
          contact: planDetails.contact || '',
          name: planDetails.userName || '',
        },
        // theme: {
        //   color: TAB_HEAD_BACK || '#1F69C1'
        // },
      };

      console.log('Final Razorpay Options:', JSON.stringify(options, null, 2));

      return new Promise((resolve, reject) => {
        const rzp = new window.Razorpay(options);

        rzp.on('payment.success', function (response) {
          console.log('Payment Success Response:', response);
          resolve(response);
        });

        rzp.on('payment.failure', function (response) {
          console.error('Payment Failure Response:', response);
          reject(new Error('Payment failed'));
        });

        rzp.open();
      });

    } catch (error) {
      console.error('Payment Service Error:', error);
      throw error;
    }
  },
};

export default PaymentService;
