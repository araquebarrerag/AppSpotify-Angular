import { Component, Input } from '@angular/core';
import { NoimagePipe } from '../../pipes/noimage.pipe';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tarjetas',
  imports: [
    NoimagePipe,
    CommonModule
  ],
  templateUrl: './tarjetas.component.html',
  styleUrl: './tarjetas.component.css'
})
export class TarjetasComponent {

  @Input() items: any[] = [];

  constructor( private router: Router ){}

  verArtista(item: any){

    let artistaId;
    if( item.type === 'artist' ){
      artistaId = item.id;
    } else {
      artistaId = item.artists[0].id;
    }

    this.router.navigate(['/artist', artistaId])

  }

}
