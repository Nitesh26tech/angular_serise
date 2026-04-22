import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count: number = 0;

  // handleIncrement(){
  //   this.count = this.count+1
  // }

  // handleDecrement(){
  //   this.count = this.count-1
  // }
  // handleReset(){
  //   this.count = 0
  // }

  // global function
  handleCounter(val: string) {
    if (val == 'plus') {
      this.count = this.count + 1;
    } else if (val == 'minus') {
      if (this.count == 0) {
      } else {
        this.count = this.count - 1;
      }
    } else {
      this.count = 0;
    }
  }
}
