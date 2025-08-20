import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SpotifyService } from '../../services/spotify.service';
import { TarjetasComponent } from '../tarjetas/tarjetas.component';
import { LoadingComponent } from '../shared/loading/loading.component';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    TarjetasComponent,
    LoadingComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  nuevasCanciones: any[] = [];
  loading: boolean;
  error: boolean;
  mensajeError: string = "";

  constructor(private spotify: SpotifyService){
    this.loading = true;
    this.error = false;

    this.spotify.getNewReleases()
      .subscribe((data: any) => {
        this.nuevasCanciones = data;
        this.loading = false;
      }, (errorServicio) => {
        this.error = true
        this.loading = false;
        this.mensajeError = errorServicio.error.error.message;
        if(this.mensajeError == 'Invalid access token'){
          this.spotify.getRefreshToken();
          location.reload();
        }
      });
  }

}
