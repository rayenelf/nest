import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private moteurRepository: MoteurRepository) {}

  startEngine(): string {
    return this.moteurRepository.start();
  }

  getEngineStatus(): string {
    return this.moteurRepository.getStatus();
  }

  stopEngine(): string {
    return this.moteurRepository.stop();
  }
}
