import { Injectable } from '@nestjs/common';

@Injectable()
export class AudioRepository {
  private isPlaying: boolean = false;

  playMusic(): string {
    this.isPlaying = true;
    return '🎵 Musique en cours de lecture!';
  }

  stopMusic(): string {
    this.isPlaying = false;
    return 'Musique arrêtée';
  }

  getStatus(): string {
    return this.isPlaying ? 'Musique en cours' : 'Audio arrêté';
  }
}
