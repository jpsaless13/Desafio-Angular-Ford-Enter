import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// Importar as interfaces corretas
import { VehicleModel } from '../interfaces/vehicle-model.interface';
import { VehicleData } from '../interfaces/vehicle-data.interface';
import { API_URL } from '../tokens/api-url.tokens';


export interface VehicleApiResponse {
  vehicles: VehicleModel[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private http = inject(HttpClient);
  #apiUrl = inject(API_URL); 

  constructor() { }

  
  getModels(): Observable<VehicleModel[]> {
    return this.http.get<VehicleApiResponse>(`${this.#apiUrl}/vehicles`).pipe(
      map(response => response.vehicles) 
    );
  }

 
  getTableData(vin: string): Observable<VehicleData> {
    return this.http.post<VehicleData>(`${this.#apiUrl}/vehicleData`, { vin: vin });
  }
}