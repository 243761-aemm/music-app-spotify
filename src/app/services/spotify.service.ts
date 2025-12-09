import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SpotifySearchResponse, Track } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  private tokenSubject = new BehaviorSubject<string>('');
  private baseUrl = 'https://api.spotify.com/v1';
  private authUrl = 'https://accounts.spotify.com/api/token';

  constructor(private http: HttpClient) {
    this.getToken();
  }

  private getToken(): void {
    const credentials = btoa(`${environment.spotify.clientId}:${environment.spotify.clientSecret}`);
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${credentials}`
    });

    const body = new HttpParams().set('grant_type', 'client_credentials');

    this.http.post<{ access_token: string }>(this.authUrl, body.toString(), { headers })
      .subscribe({
        next: (response) => this.tokenSubject.next(response.access_token),
        error: (error) => console.error('Error obteniendo token:', error)
      });
  }

  getTokenObservable(): Observable<string> {
    return this.tokenSubject.asObservable();
  }

  searchTracks(query: string): Observable<Track[]> {
    const params = new HttpParams()
      .set('q', query)
      .set('type', 'track')
      .set('limit', '20');

    return this.http.get<SpotifySearchResponse>(`${this.baseUrl}/search`, { params })
      .pipe(map(response => response.tracks.items));
  }

  getTrack(id: string): Observable<Track> {
    return this.http.get<Track>(`${this.baseUrl}/tracks/${id}`);
  }
}