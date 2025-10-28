import { WeatherData, ForecastDay } from '../types/weather';

const API_KEY = "b8ec47990074d4dc48abf3732cf696e6";

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  const data = await response.json();

  if (data.cod !== 200) {
    throw new Error(data.message || 'City not found');
  }

  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    condition: data.weather[0].main,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    icon: data.weather[0].icon,
    timestamp: data.dt,
    timezone: data.timezone,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
  };
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  const data = await response.json();

  if (data.cod !== "200") {
    throw new Error(data.message || 'Forecast not found');
  }

  const dailyData: { [key: string]: any[] } = {};
  for (const entry of data.list) {
    const date = new Date(entry.dt_txt).toLocaleDateString('en-US');
    if (!dailyData[date]) dailyData[date] = [];
    dailyData[date].push(entry);
  }

  const forecast: ForecastDay[] = Object.entries(dailyData)
    .slice(0, 5)
    .map(([date, entries]: [string, any[]]) => {
      const temps = entries.map(e => e.main.temp);
      const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
      const weather = entries[Math.floor(entries.length / 2)].weather[0];

      return {
        date,
        tempMin: Math.min(...temps),
        tempMax: Math.max(...temps),
        condition: weather.main,
        icon: weather.icon,
      };
    });

  return forecast;
}

export async function fetchWeatherByCoordinates(lat: number, lon: number): Promise<WeatherData> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  const data = await response.json();

  if (data.cod !== 200) {
    throw new Error(data.message || 'Unable to fetch weather');
  }

  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    condition: data.weather[0].main,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    icon: data.weather[0].icon,
    timestamp: data.dt,
    timezone: data.timezone,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
  };
}

export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9/5) + 32;
}

export function fahrenheitToCelsius(fahrenheit: number): number {
  return (fahrenheit - 32) * 5/9;
}