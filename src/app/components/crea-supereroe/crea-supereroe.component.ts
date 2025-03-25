import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupereroiService } from '../../services/supereroi.service';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-crea-supereroe',
  imports: [NgFor, ReactiveFormsModule],
  templateUrl: './crea-supereroe.component.html',
  styleUrl: './crea-supereroe.component.scss'
})
export class CreaSupereroeComponent {

  supereroiService = inject(SupereroiService);
  router = inject(Router);

  form: FormGroup = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    poteri: new FormArray([
      new FormControl('', [Validators.required])
    ]),
  })

  constructor(private fb: FormBuilder) {
  }

  addPotere(): void {
    const newPotere = new FormControl('', [Validators.required]); //this.fb.control('', [Validators.required]);
    (this.form.get('poteri') as FormArray).push(newPotere);
  }

  addSupereroe(): void {
    console.log(this.form.value);
    this.supereroiService.addSupereroe(this.form.value).subscribe((response) => {
      this.router.navigate(['/']);
    });
  }

  removePotere(index: number): void {
    (this.form.get('poteri') as FormArray).removeAt(index);
  }

  getPoteriControls(): FormControl[] {
    return (this.form.get('poteri') as FormArray).controls as FormControl[];
  }

}
