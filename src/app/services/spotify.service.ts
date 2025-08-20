import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {

  constructor(private http: HttpClient) { }

  async getRefreshToken() {
    const url = "https://accounts.spotify.com/api/token";

    const payload = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_secret: '4cc983b1b07f43f9ba12a9dc3589478e',
        client_id: 'ea82b3061157408dbef6940662a2c96a'
      }),
    }

    const body = await fetch(url, payload);
    const response = await body.json();
    localStorage.setItem('access_token', response.access_token);

  }

  getQuery( query: string ){
    const url = `https://api.spotify.com/v1/${query}`;

    const headers = new HttpHeaders({
      'Authorization': 'Bearer '+localStorage.getItem('access_token')
    });

    return this.http.get(url, { headers });
  }

  getNewReleases() {
    return this.getQuery('browse/new-releases')
      .pipe( map( (data: any) => data.albums.items ));
  }

  getArtistas(termino: string){
    return this.getQuery(`search?q=${ termino }&type=artist`)
      .pipe( map( (data: any) => data.artists.items ));
  }

  getArtista( id: string ){
    return this.getQuery(`artists/${ id }`);
  }

  getTopTracks( id: string ){
    return this.getQuery(`artists/${ id }/top-tracks`)
      .pipe( map( (data: any) => data.tracks ));
  }

}
