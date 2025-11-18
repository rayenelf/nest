import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  private powerGenerated: number = 0;

  generatePower(): string {
    this.powerGenerated = 100;
    return 'Générateur génère 100W d\'électricité!';
  }

  getPowerLevel(): number {
    return this.powerGenerated;
  }

  stopPowerGeneration(): string {
    this.powerGenerated = 0;
    return 'Génération d\'électricité arrêtée';
  }
}
