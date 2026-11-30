import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-list-conf',
  imports: [CommonModule, FormsModule, NgClass, RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {
  list: Conference[];
  searchTitle: string = '';
  constructor(private confService: ConferenceService) {}
  ngOnInit() {
    this.list = this.confService.List;
  }
  uppercase: string;
  conf: ListConf;

  get filteredList() {
    return this.list.filter((conf) =>
      conf.title.toLowerCase().includes(this.searchTitle.trim().toLowerCase()),
    );
  }
  participate(conf: Conference) {
    conf.nbrRevervation++;
  }

  getRemaining(conf: any) {
    return Math.max(0, conf.nbrMax - conf.nbrRevervation);
  }
}

