
import { Component, OnInit } from '@angular/core';
import { organizers } from '../../models/orgonizers';
import { OrganzersService } from '../../services/organzers-service';

@Component({
  selector: 'app-organizers',
  standalone: true,
  imports: [],
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizers implements OnInit {

  listOrganizers: organizers[] = [];
  private organizer: organizers;

  constructor(private orgService: OrganzersService) {}

  ngOnInit(): void {
    this.orgService.getAll().subscribe((data: organizers[]) => {
      this.listOrganizers = data;
      console.log(this.listOrganizers);
    });
  }


  delete(id: number): void {
    this.orgService.deleteorg(id).subscribe(
       () => {
         this.listOrganizers.splice(this.listOrganizers.indexOf(this.organizer),1)
       }
    );
  }
  add(): void {
    // Ajouter un organisateur
  }

  update(id: number): void {
    // Modifier un organisateur
  }


}
