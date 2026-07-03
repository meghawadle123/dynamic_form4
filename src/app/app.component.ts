import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    title = 'dynamic_form4';
    reGisterForm!:FormGroup
constructor(){

}
  ngOnInit(): void {
   this.createForm();
   this.onAddskill();
  }

  createForm(){
    this.reGisterForm=new FormGroup({
       skills:new FormArray([])
    })
  }

  get SkillArray(){
    return this.reGisterForm.get('skills') as FormArray
  }

  onAddskill(){
    if(this.reGisterForm.valid && this.SkillArray.length<5){
    let SkillControl=new FormGroup({
       skillName:new FormControl(null,[Validators.required,Validators.minLength(2),Validators.maxLength(40)]),
    proficiency:new FormControl(null,[Validators.required]),
    yearsExp:new FormControl(null,[Validators.required,Validators.pattern('^[0-9]+$')])
    })
    this.SkillArray.push(SkillControl);
  }
  }

  onRemove(id:number){
    this.SkillArray.removeAt(id);
  }
}
