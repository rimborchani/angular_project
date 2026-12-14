
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {

  list: any[] = [];
  searchTitle: string = '';

  constructor(private confService: ConferenceService) {}

  ngOnInit() {
    this.confService.getAll().subscribe({
      next: (data) => {
        this.list = data;
        console.log('Données reçues du backend :', data);
      },
      error: (err) => {
        console.error('Erreur backend :', err);
      }
    });
  }

  // Recherche par titre
  get filteredList() {
    return this.list.filter((conf) =>
      conf.title?.toLowerCase().includes(
        this.searchTitle.trim().toLowerCase()
      )
    );
  }

  // Participer à une conférence
  participate(conf: any) {
    if (conf.nbrRevervation < conf.nbrMax) {
      conf.nbrRevervation++;
      alert('Participation réussie !');
    } else {
      alert('Désolé, il n’y a plus de places disponibles.');
    }
  }

  // Calculer les places restantes
  getRemaining(conf: any) {
    return Math.max(0, conf.nbrMax - conf.nbrRevervation);
  }
}
