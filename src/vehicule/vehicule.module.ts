import { Module } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { VehiculeService } from './vehicule.service';
import { VehiculeController } from './vehicule.controller';
import { MoteurModule } from '../moteur/moteur.module';
import { GenerateurModule } from '../generateur/generateur.module';
import { PhareModule } from '../phare/phare.module';
import { AudioModule } from '../audio/audio.module';

@Module({
  imports: [MoteurModule, GenerateurModule, PhareModule, AudioModule],
  providers: [VehiculeRepository, VehiculeService],
  controllers: [VehiculeController],
  exports: [VehiculeService],
})
export class VehiculeModule {}
