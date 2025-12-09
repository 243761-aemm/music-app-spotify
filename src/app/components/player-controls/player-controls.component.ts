import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../services/player.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-player-controls',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player-controls.component.html',
  styleUrls: ['./player-controls.component.css']
})
export class PlayerControlsComponent implements OnInit {
  currentTrack: Track | null = null;

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.playerService.currentTrack$.subscribe(track => {
      this.currentTrack = track;
    });
  }

  getArtistNames(track: Track): string {
    return track.artists.map(a => a.name).join(', ');
  }
}