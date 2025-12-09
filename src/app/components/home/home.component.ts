import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrentTrackComponent } from '../current-track/current-track.component';
import { PlaylistComponent } from '../playlist/playlist.component';
import { PlayerService } from '../../services/player.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CurrentTrackComponent, PlaylistComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentTrack: Track | null = null;
  playlist: Track[] = [];

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.playerService.currentTrack$.subscribe(track => {
      this.currentTrack = track;
    });

    this.playerService.playlist$.subscribe(tracks => {
      this.playlist = tracks;
    });
  }
}