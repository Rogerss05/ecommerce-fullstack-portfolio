import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  });

  async createCheckoutSession(cartItems: any[]) {
    // Transformamos tus productos al formato que pide Stripe
    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: 'mxn', // Pesos mexicanos (o usd)
        product_data: {
          name: item.name,
          images: [item.image], // Stripe mostrará la foto al cobrar
        },
        unit_amount: Math.round(item.price * 100), // Stripe maneja centavos (100 = $1.00)
      },
      quantity: 1, // Por ahora 1 de cada uno
    }));

    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: 'http://localhost:3001/success', // A donde vuelve si paga bien
      cancel_url: 'http://localhost:3001/cart',    // A donde vuelve si se arrepiente
    });

    return { url: session.url }; // Devolvemos el link de pago
  }
}