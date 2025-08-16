import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Tag } from '../models/Tag.model';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class TagService {

  private apiUrl = `${environment.apiBaseUrl}/v1/tags/user`;

  constructor(private http: HttpClient) { }

  getUserTags(id: number): Observable<Tag[]> {
    return this.http.get<Tag[]>(`${this.apiUrl}/${id}`);
  }
}
