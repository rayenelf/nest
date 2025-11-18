import { Injectable } from '@nestjs/common';
import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class AudioService {
  constructor(
    private audioRepository: AudioRepository,
    private generateurService: GenerateurService,
  ) {}

  playMusic(): string {
    const powerLevel = this.generateurService.getPowerLevel();
    if (powerLevel > 0) {
      return this.audioRepository.playMusic();
    }
    return 'Impossible de lire la musique: pas d\'électricité disponible!';
  }

  stopMusic(): string {
    return this.audioRepository.stopMusic();
  }

  getStatus(): string {
    return this.audioRepository.getStatus();
  }
}
