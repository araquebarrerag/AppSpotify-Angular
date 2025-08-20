import { Component } from '@angular/core';
import { SpotifyService } from '../../services/spotify.service';
import { CommonModule } from '@angular/common';
import { NoimagePipe } from '../../pipes/noimage.pipe';
import { TarjetasComponent } from '../tarjetas/tarjetas.component';
import { LoadingComponent } from '../shared/loading/loading.component';

@Component({
  selector: 'app-search',
  imports: [
    CommonModule,
    TarjetasComponent,
    LoadingComponent
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {

  artistas: any[] = [];
  loading: boolean;

  constructor(private spotify: SpotifyService){
    this.loading = false;
  }

  buscar(termino: string){
    if(termino.length == 0){
      this.loading = false;
      this.artistas = [];
    } else {
      this.loading = true;

      this.spotify.getArtistas(termino).subscribe((data: any)=>{
        this.artistas = data;
        this.loading = false;
      })
    }
  }

}
