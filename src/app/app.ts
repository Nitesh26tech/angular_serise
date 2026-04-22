import { Component, signal } from '@angular/core';
import { Home } from './home/home';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [Home,Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-app'); //this property 1
  name = 'code step by step'; //this property 2

  updateName(){
  // this.name = 21;  //typescript error
  this.name = 'Nitesh'
  }



}


//ng serve
//ng generate Component Component_name & ng c Component_name
//use a Component with his selector name 
//we can also change the selector name 
// selector - ts file 
// import Component name in import section