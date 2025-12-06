import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class App {
  counter=0;
Changedetectorref=inject(ChangeDetectorRef);

  constructor(){
 setInterval(() => {
    this.counter++;
    console.log(this.counter);
    this.Changedetectorref.detectChanges();
  }, 1000);
  }
 

}

