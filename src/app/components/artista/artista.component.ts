import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SpotifyService } from '../../services/spotify.service';
import { NoimagePipe } from '../../pipes/noimage.pipe';
import { LoadingComponent } from '../shared/loading/loading.component';
import { CommonModule } from '@angular/common';
import { DomseguroPipe } from '../../pipes/domseguro.pipe';

@Component({
  selector: 'app-artista',
  imports: [
    NoimagePipe, 
    RouterLink,
    LoadingComponent,
    CommonModule,
    DomseguroPipe
  ],
  templateUrl: './artista.component.html',
  styleUrl: './artista.component.css'
})
export class ArtistaComponent {

  artista: any = {};
  topTracks: any[] = [];
  loading: boolean;

  constructor(
    private router: ActivatedRoute,
    private spotify: SpotifyService
  ){
    this.loading = true;
    this.router.params.subscribe( (params: any) => {
      this.getArtista(params.id);
      this.getTopTracks(params.id);
    })
  }
  
  getArtista( id: string ){
    this.loading = true;
    this.spotify.getArtista(id).subscribe(artista => {
      this.artista = artista;
      this.loading = false;
    })
  }

  getTopTracks( id: string ) {
    this.spotify.getTopTracks(id).subscribe( topTracks => {
      console.log(topTracks);
      this.topTracks = topTracks;
    })
  }

}
