import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule,CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('signalapp');

  fields=[
     {
      name:'firstname',
      type :'text',
      label:'first name',
      required:true
     },
     {
      name:'age',
      label:'age',
      type:'number',
      required:true
     },
     {
      name:'country',
      label:'Country',
      type:'dropdown',
      options:[
        {label:'India',value:'IN'},
        {label:'US',value:'US'}
      ]
     },
     {
      label:'subscribe',
      name:'subscribe',
      type:'checkbox',

     }

  ]
  ref = 2
 data =`hello  ${this.ref}` 
 form!:FormGroup;
 constructor(private forms:FormBuilder){

 }
 ngOnInit(){
  let controls:any= {}
  this.fields.forEach((filed)=>{
    controls[filed.name] = ["",filed.required?Validators.required:[]]
  })
  this.form = this.forms.group(controls)
 }
 submit(){
  console.log(this.form.value)
  console.log(this.data)
 }
    
}
