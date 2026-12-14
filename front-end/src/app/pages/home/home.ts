import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  list: conference[] = [];
  searchTitle: string = '';

  constructor(private confService: ConferenceService) {}

  ngOnInit() {
    this.confService.getAll().subscribe({
      next: (data: conference[]) => {
        this.list = data;
        console.log('Données du backend :', this.list);
      },
      error: (err) => {
        console.error('Erreur backend :', err);
      }
    });
  }

  uppercase: string = '';

  participate(conf: conference) {
    conf.nbrRevervation++;
  }
}
