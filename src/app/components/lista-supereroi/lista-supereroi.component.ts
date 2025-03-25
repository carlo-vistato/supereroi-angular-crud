import { Component, OnInit } from '@angular/core';
import { Supereroe } from '../../models/supereroe.model';
import { SupereroiService } from '../../services/supereroi.service';
import { catchError } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-supereroi',
  imports: [RouterLink],
  templateUrl: './lista-supereroi.component.html',
  styleUrl: './lista-supereroi.component.scss'
})
export class ListaSupereroiComponent implements OnInit {

  supereroi: Supereroe[] = [];

  constructor(private supereroiService: SupereroiService) { }

  ngOnInit(): void {
    this.getSupereroi();
  }

  getSupereroi() {
    this.supereroiService.getSupereroi().pipe(
      catchError((error) => {
        console.error('Error fetching supereroi:', error);
        alert('An error occurred while fetching supereroi. Please try again later.');
        return []; // Return an empty array or handle the error as needed
      })
    ).subscribe(
      (supereroi: Supereroe[]) => {
        this.supereroi = supereroi;
        console.log('Supereroi fetched successfully:', this.supereroi);
      }
    );
  }

}
