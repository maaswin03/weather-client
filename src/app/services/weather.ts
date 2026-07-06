import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Weather } from '../models/weather.model';
import { baseUrl } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private http = inject(HttpClient);


  getWeather(): Observable<Weather[]> {
    return this.http.get<Weather[]>(baseUrl);
  }

}