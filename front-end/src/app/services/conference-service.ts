import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {

  urlbackend: string = 'https://angular-project-1-hb5d.onrender.com/api/conferences';

  private http = inject(HttpClient);

  getAll() {
    return this.http.get<any[]>(this.urlbackend);
  }
}
