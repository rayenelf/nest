import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class PhareService {
  constructor(
    private phareRepository: PhareRepository,
    private generateurService: GenerateurService,
  ) {}

  turnOn(): string {
    const powerLevel = this.generateurService.getPowerLevel();
    if (powerLevel > 0) {
      return this.phareRepository.turnOn();
    }
    return 'Impossible d\'allumer les phares: pas d\'électricité disponible!';
  }

  turnOff(): string {
    return this.phareRepository.turnOff();
  }

  getStatus(): string {
    return this.phareRepository.getStatus();
  }
}
