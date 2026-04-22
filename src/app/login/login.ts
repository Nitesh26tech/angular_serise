import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  // name:string = "Nitesh" //property with type
  // name = "nitesh"        // auto type
  // let y = 20             // not allow

  data:string|number = "Hello" //property with multi type 
  
  // other:string|boolean|number = true
  other:any = true 

  updateName(){
    // this.name = "peter"
    // this.name = 20
    // let x = 30 // variable

    // multi type 
      this.data = 30 
      this.other = "hello"
      this.other = 30
  }

  sum(a:number,b:number){
  console.log("Sum", a + b)
  }
}
