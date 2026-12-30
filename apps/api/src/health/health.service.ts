import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealth() {
    return {
      status: 'ok',
      service: 'product-hub-api',
      timestamp: new Date().toISOString(),
    };
  }
}