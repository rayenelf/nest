import { Controller, Get, Post } from '@nestjs/common';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private audioService: AudioService) {}

  @Post('play')
  playMusic(): string {
    return this.audioService.playMusic();
  }

  @Post('stop')
  stopMusic(): string {
    return this.audioService.stopMusic();
  }

  @Get('status')
  getStatus(): string {
    return this.audioService.getStatus();
  }
}
