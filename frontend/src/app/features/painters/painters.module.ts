import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { PaintersComponent } from './painters.component';

const routes: Routes = [
  { path: '', component: PaintersComponent }
];

@NgModule({
  declarations: [
    PaintersComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class PaintersModule { }