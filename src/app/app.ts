import { Component, inject } from '@angular/core';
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
  styleUrl: './app.scss'
})
export class App {
[x: string]: any;

  fb=inject(FormBuilder);
  myForm=this.fb.group({
    fullName:['',[Validators.required,Validators.minLength(3)]],
    email:['',[Validators.required,Validators.email]],
    age:['',[Validators.required,Validators.min(18)]],
    terms:[false,Validators.requiredTrue],
    password:['',[Validators.required,Validators.minLength(6)]],

    
  });
   resetForm(){
    this.myForm.reset();
  }
  onSubmit(){
    console.log(this.myForm.value); 
  }
}

