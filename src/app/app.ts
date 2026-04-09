import { Component, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';

import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TitleCasePipe,DatePipe,CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name : string | undefined ;
  dateObj : string | undefined;
  amount :string |undefined;

  onNameChange(value :string){
    this.name = value
  }

  onDateChange(value :string){
    this.dateObj = value
  }

  onAmountChange(value :string){
    this.amount = value
  }

  
}
