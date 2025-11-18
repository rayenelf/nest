import { Injectable } from '@nestjs/common';

@Injectable()
export class VehiculeRepository {
  private isOperating: boolean = false;

  operate(): string {
    this.isOperating = true;
    return 'Véhicule en fonctionnement!';
  }

  stop(): string {
    this.isOperating = false;
    return 'Véhicule arrêté';
  }

  getOperatingStatus(): string {
    return this.isOperating ? 'Véhicule actif' : 'Véhicule arrêté';
  }
}
