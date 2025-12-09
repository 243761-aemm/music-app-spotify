import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-current-track',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './current-track.component.html',
  styleUrls: ['./current-track.component.css']
})
export class CurrentTrackComponent {
  @Input() track: Track | null = null;

  getArtistNames(track: Track): string {
    return track.artists.map(a => a.name).join(', ');
  }
}