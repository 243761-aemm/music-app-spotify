import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../services/player.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './playlist.component.html',
  styleUrls: ['./playlist.component.css']
})
export class PlaylistComponent {
  @Input() tracks: Track[] = [];

  constructor(private playerService: PlayerService) {}

  getArtistNames(track: Track): string {
    return track.artists.map(a => a.name).join(', ');
  }

  removeTrack(trackId: string): void {
    this.playerService.removeFromPlaylist(trackId);
  }
}