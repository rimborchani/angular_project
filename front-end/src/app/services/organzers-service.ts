import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { organizers } from '../models/orgonizers';

@Injectable({
  providedIn: 'root',
})
export class OrganzersService {
  urlbackend :string="https://angular-project-1-hb5d.onrender.com/api/organizers";
  //constructor(private http:HttpClient) {
  //}
  private http=inject(HttpClient);
  getAll() {
    //return this.http.get<Organzers[]>(this.urlbackend);
    return this.http.get<organizers[]>(this.urlbackend);
  }
  deleteorg(id: number) {
    return this.http.delete(`${this.urlbackend}/${id}`);
  }
  getbyid(id: number) {
    return this.http.get<organizers>(`${this.urlbackend}/${id}`);
  }
  updateorg(id: number, org: organizers) {
    return this.http.put(`${this.urlbackend}/${id}`, org);
  }
  addorg(org: organizers) {
    return this.http.post(this.urlbackend, org);
  }
}
