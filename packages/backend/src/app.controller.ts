import { Controller, Get } from '@nestjs/common';
import { hello } from '@core/index';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return hello();
  }
}
