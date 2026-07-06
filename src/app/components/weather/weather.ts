import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather';
import { Weather } from '../../models/weather.model';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class WeatherComponent implements OnInit {
  // Varibles for storing and updating
  weather = signal<Weather[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private service: WeatherService) { }

  ngOnInit(): void {
    this.loadWeather();
  }

  // function to load weather data from the service
  loadWeather(): void {

    this.loading.set(true);
    this.error.set(null);

    this.service.getWeather().subscribe({
      next: (data) => {
        this.weather.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Unable to load weather information. Please try again.');
        this.loading.set(false);
      }
    });
  }

  // function to check if the temperature is hot
  isHot(temp: number): boolean {
    return temp > 30;
  }

}