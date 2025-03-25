import { Component, inject, Input, OnInit } from '@angular/core';
import { SupereroiService } from '../../services/supereroi.service';
import { catchError, of } from 'rxjs';
import { Supereroe } from '../../models/supereroe.model';

@Component({
  selector: 'app-dettaglio-supereroe',
  imports: [],
  templateUrl: './dettaglio-supereroe.component.html',
  styleUrl: './dettaglio-supereroe.component.scss'
})
export class DettaglioSupereroeComponent implements OnInit {

  @Input() id!: number;

  supereroe: Supereroe | undefined;

  supereroiService = inject(SupereroiService);

  ngOnInit(): void {
    // Logica per il recupero dei dettagli del supereroe
    console.log('ID del supereroe:', this.id);
    this.supereroiService.getSupereroe(this.id).pipe(
      catchError((error) => {
        console.error('Error fetching supereroe:', error);
        alert('An error occurred while fetching supereroe details. Please try again later.');
        return of(null);
      })
    ).subscribe(
      (supereroe) => {
        if (!supereroe) {
          console.error('Supereroe not found:', this.id);
          return;
        }
        console.log('Dettagli del supereroe:', supereroe);
        this.supereroe = supereroe;
      })
  }

}
