import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private isRunning: boolean = false;

  start(): string {
    this.isRunning = true;
    return 'Moteur démarré avec succès!';
  }

  getStatus(): string {
    return this.isRunning ? 'Moteur actif' : 'Moteur arrêté';
  }

  stop(): string {
    this.isRunning = false;
    return 'Moteur arrêté';
  }
}
