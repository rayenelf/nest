import { Controller, Get, Post } from '@nestjs/common';
import { GenerateurService } from './generateur.service';

@Controller('generateur')
export class GenerateurController {
  constructor(private generateurService: GenerateurService) {}

  @Post('generate')
  generatePower(): string {
    return this.generateurService.generatePower();
  }

  @Post('stop')
  stopPowerGeneration(): string {
    return this.generateurService.stopPowerGeneration();
  }

  @Get('power-level')
  getPowerLevel(): { powerLevel: number } {
    return { powerLevel: this.generateurService.getPowerLevel() };
  }
}
