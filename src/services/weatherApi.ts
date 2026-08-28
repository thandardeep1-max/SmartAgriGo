import {
  WeatherCurrent,
  HourlyForecastItem,
  DailyForecastItem,
  AgriAdvisory
} from '../types';
import {
  mockCurrentWeather,
  mockHourlyForecast,
  mockDailyForecast,
  mockAgriAdvisories
} from '../data/mockData';

export const weatherApi = {
  async getCurrentWeather(_location = 'Sehore, Madhya Pradesh'): Promise<{
    current: WeatherCurrent;
    hourly: HourlyForecastItem[];
    daily: DailyForecastItem[];
    advisories: AgriAdvisory[];
  }> {
    // Simulated weather intelligence fetch
    await new Promise((resolve) => setTimeout(resolve, 400));

    return {
      current: mockCurrentWeather,
      hourly: mockHourlyForecast,
      daily: mockDailyForecast,
      advisories: mockAgriAdvisories,
    };
  },
};
