import { Injectable } from '@nestjs/common';

@Injectable()
export class CustomersService {
  greetCustomer(): string {
    return 'Hello, valued customer! from services';
  }
}
