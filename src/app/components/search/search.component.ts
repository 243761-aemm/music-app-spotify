import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SpotifyService } from '../../services/spotify.service';
import { PlayerService } from '../../services/player.service';
import { Track } from '../../models/track.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  searchResults: Track[] = [];
  currentQuery = '';
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private spotifyService: SpotifyService,
    private playerService: PlayerService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const query = params['query'];
      if (query) {
        this.currentQuery = query;
        this.performSearch(query);
      }
    });
  }

  performSearch(query: string): void {
    this.loading = true;
    this.spotifyService.searchTracks(query).subscribe({
      next: (tracks) => {
        this.searchResults = tracks;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error en la búsqueda:', error);
        this.loading = false;
      }
    });
  }

  selectTrack(track: Track): void {
    this.playerService.setCurrentTrack(track);
  }

  getArtistNames(track: Track): string {
    return track.artists.map(a => a.name).join(', ');
  }
}