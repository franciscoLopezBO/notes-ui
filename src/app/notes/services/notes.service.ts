import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tag } from 'src/app/shared/models/Tag.model';
import { environment } from 'src/environments/environment';
import { Note } from '../components/panel/panel.component';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private apiUrl = `${environment.apiBaseUrl}/v1/notes/user`;

  constructor(private http: HttpClient) { }

  getUserNotes(id: number): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.apiUrl}/${id}`);
  }
}
