import { Controller, Post, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-checkout-session')
  create(@Body() cartItems: any[]) {
    return this.paymentsService.createCheckoutSession(cartItems);
  }
}