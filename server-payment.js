
/**
 * BACKEND CODE - DO NOT RUN IN BROWSER
 * 
 * This file represents the Node.js/Express server logic required to handle 
 * the Malaysian payment methods via Stripe.
 * 
 * Dependencies: npm install express stripe cors body-parser dotenv
 */

const express = require('express');
const Stripe = require('stripe');
const cors = require('cors');
require('dotenv').config();

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

// 1. Create Payment Intent
app.post('/api/payment/create-intent', async (req, res) => {
  const { amount, currency, paymentMethodType } = req.body;

  try {
    // Map frontend types to Stripe types
    // 'fpx', 'grabpay', 'card' are supported directly. 
    // Touch 'n Go is supported via 'alipay' or specific beta features depending on Stripe account region.
    
    const params = {
      amount: Math.round(amount * 100), // Convert MYR to cents
      currency: 'myr',
      payment_method_types: [paymentMethodType === 'Touch \'n Go eWallet' ? 'fpx' : 'card'], // Simplified for example
    };

    // Special handling for FPX/GrabPay redirection flows
    if (paymentMethodType === 'fpx' || paymentMethodType === 'grabpay') {
        params.payment_method_types = [paymentMethodType];
    }

    const paymentIntent = await stripe.paymentIntents.create(params);

    // Logging for security
    console.log(`Payment Intent Created: ${paymentIntent.id} for ${amount} MYR`);

    res.send({
      clientSecret: paymentIntent.client_secret,
      id: paymentIntent.id
    });
  } catch (error) {
    console.error('Stripe Error:', error);
    res.status(500).send({ error: error.message });
  }
});

// 2. Webhook Handler (Handle success/failure asynchronously)
app.post('/webhook', express.raw({type: 'application/json'}), (request, response) => {
  const sig = request.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    response.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('Payment Succeeded:', paymentIntent.id);
      // TODO: Update database order status to 'PAID'
      // TODO: Trigger WhatsApp notification function
      break;
    case 'payment_intent.payment_failed':
      console.log('Payment Failed:', event.data.object.id);
      // TODO: Notify user or release inventory
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  response.send();
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`Node server running on port ${PORT}`));
