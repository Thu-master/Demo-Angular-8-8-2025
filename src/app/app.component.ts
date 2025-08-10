import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GokuService} from './services/goku.service';
import {Observable} from 'rxjs';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions, MatCardSubtitle, MatButton, MatCardImage],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'demo-8.8';
  dataGoku$: Observable<any>;
  mydata:any =[];
  constructor(private gokuService: GokuService) {
    this.dataGoku$ = this.gokuService.getGoku();
    console.log(this.dataGoku$);
    // let dataList = this.dataGoku$.subscribe(data => {
    //   console.log(data);
    // })
    this.dataGoku$.subscribe(data => {
      this.mydata = data.items;
      console.log(data);
    })
  }
}
