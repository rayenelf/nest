import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from './generateur.repository';

@Injectable()
export class GenerateurService {
  constructor(private generateurRepository: GenerateurRepository) {}

  generatePower(): string {
    return this.generateurRepository.generatePower();
  }

  getPowerLevel(): number {
    return this.generateurRepository.getPowerLevel();
  }

  stopPowerGeneration(): string {
    return this.generateurRepository.stopPowerGeneration();
  }
}
