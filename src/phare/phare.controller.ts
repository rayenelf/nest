import { Controller, Get, Post } from '@nestjs/common';
import { PhareService } from './phare.service';

@Controller('phare')
export class PhareController {
  constructor(private phareService: PhareService) {}

  @Post('turn-on')
  turnOn(): string {
    return this.phareService.turnOn();
  }

  @Post('turn-off')
  turnOff(): string {
    return this.phareService.turnOff();
  }

  @Get('status')
  getStatus(): string {
    return this.phareService.getStatus();
  }
}
