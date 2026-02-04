import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  imports: [],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {
  display: string = '';
  result: number | null = null;
  errorMsg: string = ''


  pressNumber(num: string){
    this.errorMsg = '';
    this.display+= num
  }

  pressOperator(op: string){
    if(this.display === ''){
      this.errorMsg = 'please enter a number first';
      return
    }

    this.display+= `${op}`
  }

  calculate(){
    if(this.display === ''){
      this.errorMsg = 'no numbers to calculate';
      return;
    }

    try {
      this.result = eval(this.display);
      
      if(this.result !== null){
        this.display = this.result.toString()
      }
    } catch (error) {
      this.errorMsg = 'invalid calculation'
    }
  }


  clear(){
    this.display = '';
    this.result = null;
    this.errorMsg = ''
  }
}
