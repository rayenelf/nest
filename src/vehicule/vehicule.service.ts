import { Injectable } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
  constructor(
    private vehiculeRepository: VehiculeRepository,
    private moteurService: MoteurService,
    private generateurService: GenerateurService,
    private phareService: PhareService,
    private audioService: AudioService,
  ) {}

  operate(): object {
    const steps: string[] = [];

    // Step 1: Start the engine
    steps.push(`1. ${this.moteurService.startEngine()}`);

    // Step 2: Generate power
    steps.push(`2. ${this.generateurService.generatePower()}`);

    // Step 3: Turn on headlights
    steps.push(`3. ${this.phareService.turnOn()}`);

    // Step 4: Play music
    steps.push(`4. ${this.audioService.playMusic()}`);

    // Step 5: Operate the vehicle
    steps.push(`5. ${this.vehiculeRepository.operate()}`);

    return {
      message: 'Véhicule opérationnel!',
      steps: steps,
      status: this.getStatus(),
    };
  }

  stop(): object {
    const steps: string[] = [];

    // Stop all systems
    steps.push(`1. ${this.audioService.stopMusic()}`);
    steps.push(`2. ${this.phareService.turnOff()}`);
    steps.push(`3. ${this.generateurService.stopPowerGeneration()}`);
    steps.push(`4. ${this.moteurService.stopEngine()}`);
    steps.push(`5. ${this.vehiculeRepository.stop()}`);

    return {
      message: 'Tous les systèmes arrêtés',
      steps: steps,
    };
  }

  getStatus(): object {
    return {
      moteur: this.moteurService.getEngineStatus(),
      generateur: `Niveau d'électricité: ${this.generateurService.getPowerLevel()}W`,
      phare: this.phareService.getStatus(),
      audio: this.audioService.getStatus(),
      vehicule: this.vehiculeRepository.getOperatingStatus(),
    };
  }
}
