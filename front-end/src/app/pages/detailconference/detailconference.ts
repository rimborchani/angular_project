import { Component, OnInit } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detailconference',
  imports: [CommonModule, RouterLink],
  templateUrl: './detailconference.html',
  styleUrl: './detailconference.css',
})
export class Detailconference implements OnInit {

  conference: any;

  constructor(
    private confService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit() {

    const id = Number(this.currentRoute.snapshot.params['id']);

    console.log('ID récupéré :', id);

    this.confService.getAll().subscribe({
      next: (data) => {

        this.conference = data.find(
          conf => conf.id === id
        );

        console.log('Conférence trouvée :', this.conference);

      },
      error: (err) => {
        console.error('Erreur récupération conférences :', err);
      }
    });

  }
}
