import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Equipment {
  id?: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  private jsonUrl = 'assets/data.json'; 

  constructor(private http: HttpClient) {}

  getAll(): Observable<Equipment[]> {
    return this.http.get<Equipment[]>(this.jsonUrl);
  }

  getById(id: number): Observable<Equipment> {
    return this.http.get<Equipment[]>(this.jsonUrl).pipe(
      map(items => items.find(item => item.id === id)!)
    );
  }
}
