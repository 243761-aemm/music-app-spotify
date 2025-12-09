import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { routes } from './app.routes';
import { SpotifyService } from './services/spotify.service';
import { switchMap, take } from 'rxjs/operators';


const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('accounts.spotify.com')) {
    return next(req);
  }

  const spotifyService = inject(SpotifyService);
  
  return spotifyService.getTokenObservable().pipe(
    take(1),
    switchMap(token => {
      if (token) {
        const cloned = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
        return next(cloned);
      }
      return next(req);
    })
  );
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
