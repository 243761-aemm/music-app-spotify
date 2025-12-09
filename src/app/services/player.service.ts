import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Track } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private currentTrackSubject = new BehaviorSubject<Track | null>(null);
  private playlistSubject = new BehaviorSubject<Track[]>([]);

  currentTrack$: Observable<Track | null> = this.currentTrackSubject.asObservable();
  playlist$: Observable<Track[]> = this.playlistSubject.asObservable();

  setCurrentTrack(track: Track): void {
    this.currentTrackSubject.next(track);
    this.addToPlaylist(track);
  }

  addToPlaylist(track: Track): void {
    const currentPlaylist = this.playlistSubject.value;
    if (!currentPlaylist.find(t => t.id === track.id)) {
      this.playlistSubject.next([...currentPlaylist, track]);
    }
  }

  removeFromPlaylist(trackId: string): void {
    const currentPlaylist = this.playlistSubject.value;
    this.playlistSubject.next(currentPlaylist.filter(t => t.id !== trackId));
  }

  clearPlaylist(): void {
    this.playlistSubject.next([]);
  }
}