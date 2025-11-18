import { Controller, Get, Post } from '@nestjs/common';
import { MoteurService } from './moteur.service';

@Controller('moteur')
export class MoteurController {
  constructor(private moteurService: MoteurService) {}

  @Post('start')
  startMoteur(): string {
    return this.moteurService.startEngine();
  }

  @Post('stop')
  stopMoteur(): string {
    return this.moteurService.stopEngine();
  }

  @Get('status')
  getMoteurStatus(): string {
    return this.moteurService.getEngineStatus();
  }
}
