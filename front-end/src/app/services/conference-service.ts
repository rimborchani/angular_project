import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {

  urlbackend: string = 'http://localhost:8089/api/conferences';

  private http = inject(HttpClient);

  getAll() {
    return this.http.get<any[]>(this.urlbackend);
  }
}
