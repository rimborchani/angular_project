import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { ConferenceService } from '../../services/conference-service';



@Component({
  selector: 'app-home',
  standalone:true,
  imports: [CommonModule,  FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  //cycle de vie d'un composant
  list: Conference[];
  searchTitle: string;
  constructor(private confService: ConferenceService) {}
  //2
  ngOnInit() {
    this.list =this.confService.List;

 }
  /* title: string = 'Home Page';
  enable: boolean = false;


  change() {
    this.title = '4DAS10';
    this.enable = true;
  }*/
  uppercase: string;
  participate(conf: Conference) {
    conf.nbrRevervation++;
  }
}
