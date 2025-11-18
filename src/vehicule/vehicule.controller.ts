import { Controller, Get, Post } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';

@Controller('vehicule')
export class VehiculeController {
  constructor(private vehiculeService: VehiculeService) {}

  @Post('operate')
  operate(): object {
    return this.vehiculeService.operate();
  }

  @Post('stop')
  stop(): object {
    return this.vehiculeService.stop();
  }

  @Get('status')
  getStatus(): object {
    return this.vehiculeService.getStatus();
  }
}
