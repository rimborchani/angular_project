import { Component } from '@angular/core';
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
export class Detailconference {
  conference: Conference | undefined;
  constructor(private confService: ConferenceService, private currentRoute : ActivatedRoute) {
    }
    ngOnInit(){
      const id = Number(this.currentRoute.snapshot.params['id']);

      console.log('ID récupéré :', id);

      this.conference = this.confService.List.find(
        conf => conf.id === id
      );

      console.log('Conférence trouvée :', this.conference);
    }


}
