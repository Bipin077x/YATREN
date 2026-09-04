export interface WeatherData {
  temperature: number;
  humidity: number;
  wind_speed: number;
  wind_direction?: string;
  condition: string; // Normalized: 'Clear', 'Cloudy', 'Rain', 'Storm', 'Fog'
  rainfall?: number; // mm
  observed_at: Date;
  provider: string;
}

export interface IWeatherProvider {
  getCurrentWeather(lat: number, lng: number): Promise<WeatherData>;
  getForecast(lat: number, lng: number, days: number): Promise<WeatherData[]>;
}

export class OpenMeteoWeatherProvider implements IWeatherProvider {
  private mapWeatherCodeToCondition(code: number): string {
    // Open-Meteo WMO codes
    if (code === 0) return 'Clear';
    if (code >= 1 && code <= 3) return 'Cloudy';
    if (code >= 45 && code <= 48) return 'Fog';
    if (code >= 51 && code <= 67) return 'Rain';
    if (code >= 71 && code <= 77) return 'Snow'; // or map to Rain/Cloudy
    if (code >= 80 && code <= 82) return 'Rain';
    if (code >= 95 && code <= 99) return 'Storm';
    return 'Clear';
  }

  async getCurrentWeather(lat: number, lng: number): Promise<WeatherData> {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m`);
      if (!response.ok) throw new Error('Weather API Error');
      const data = await response.json();

      return {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        wind_speed: data.current.wind_speed_10m,
        wind_direction: `${data.current.wind_direction_10m}°`,
        condition: this.mapWeatherCodeToCondition(data.current.weather_code),
        rainfall: data.current.precipitation,
        observed_at: new Date(data.current.time),
        provider: 'OpenMeteo'
      };
    } catch (e) {
      console.error('Failed to fetch real weather, falling back to mock.', e);
      return new MockWeatherProvider().getCurrentWeather(lat, lng);
    }
  }

  async getForecast(lat: number, lng: number, days: number): Promise<WeatherData[]> {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=${days}`);
      if (!response.ok) throw new Error('Weather API Error');
      const data = await response.json();

      const forecast: WeatherData[] = [];
      for (let i = 0; i < data.daily.time.length; i++) {
        forecast.push({
          temperature: (data.daily.temperature_2m_max[i] + data.daily.temperature_2m_min[i]) / 2,
          humidity: 50, // not provided in daily simple
          wind_speed: 10,
          condition: this.mapWeatherCodeToCondition(data.daily.weather_code[i]),
          rainfall: data.daily.precipitation_sum[i],
          observed_at: new Date(data.daily.time[i]),
          provider: 'OpenMeteo'
        });
      }
      return forecast;
    } catch (e) {
      return new MockWeatherProvider().getForecast(lat, lng, days);
    }
  }
}

export class MockWeatherProvider implements IWeatherProvider {
  async getCurrentWeather(lat: number, lng: number): Promise<WeatherData> {
    const baseTemp = 20 + (lat % 10);
    const conditions = ['Clear', 'Cloudy', 'Rain', 'Storm', 'Fog'];
    const condition = conditions[Math.floor(Math.abs(lng) % conditions.length)];
    
    return {
      temperature: Number(baseTemp.toFixed(1)),
      humidity: 50 + (Math.abs(lat + lng) % 40),
      wind_speed: 10 + (Math.abs(lat) % 20),
      wind_direction: 'NE',
      condition,
      rainfall: condition === 'Rain' || condition === 'Storm' ? 12.5 : 0,
      observed_at: new Date(),
      provider: 'MockWeatherAPI'
    };
  }

  async getForecast(lat: number, lng: number, days: number): Promise<WeatherData[]> {
    const forecast: WeatherData[] = [];
    const current = await this.getCurrentWeather(lat, lng);
    
    for (let i = 1; i <= days; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      forecast.push({
        ...current,
        temperature: current.temperature + (Math.random() * 4 - 2),
        observed_at: date,
      });
    }
    
    return forecast;
  }
}
