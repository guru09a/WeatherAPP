import { Cloud, CloudRain, Sun, CloudSnow, Wind, Droplets, Gauge, Sunrise, Sunset } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { WeatherData, TemperatureUnit } from '../types/weather';
import { celsiusToFahrenheit } from '../utils/weatherApi';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

const getWeatherIcon = (condition: string) => {
  switch (condition.toLowerCase()) {
    case 'clear':
      return <Sun className="h-16 w-16 text-yellow-500" />;
    case 'rain':
      return <CloudRain className="h-16 w-16 text-blue-500" />;
    case 'snow':
      return <CloudSnow className="h-16 w-16 text-blue-300" />;
    case 'clouds':
      return <Cloud className="h-16 w-16 text-gray-400" />;
    default:
      return <Cloud className="h-16 w-16 text-gray-400" />;
  }
};

const formatTime = (timestamp: number, timezone: number) => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    timeZone: 'UTC'
  });
};

const formatDateTime = (timestamp: number, timezone: number) => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }) + ' • ' + formatTime(timestamp, timezone);
};

export function CurrentWeather({ weather, unit }: CurrentWeatherProps) {
  const temp = unit === 'celsius' ? weather.temperature : celsiusToFahrenheit(weather.temperature);
  const feelsLike = unit === 'celsius' ? weather.feelsLike : celsiusToFahrenheit(weather.feelsLike);
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="space-y-6">
        {/* Location and Date */}
        <div className="text-center">
          <h2 className="text-gray-900">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {formatDateTime(weather.timestamp, weather.timezone)}
          </p>
        </div>

        {/* Temperature and Condition */}
        <div className="flex items-center justify-center gap-8">
          {getWeatherIcon(weather.condition)}
          <div>
            <div className="text-6xl text-gray-900">
              {Math.round(temp)}{unitSymbol}
            </div>
            <p className="text-gray-600 mt-2 capitalize">
              {weather.condition}
            </p>
          </div>
        </div>

        {/* Feels Like */}
        <div className="text-center">
          <p className="text-gray-600">
            Feels like {Math.round(feelsLike)}{unitSymbol}
          </p>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
          <div className="flex items-center gap-3">
            <Droplets className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-sm text-gray-600">Humidity</p>
              <p className="text-gray-900">{weather.humidity}%</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Wind className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Wind Speed</p>
              <p className="text-gray-900">{weather.windSpeed} m/s</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Gauge className="h-5 w-5 text-purple-500" />
            <div>
              <p className="text-sm text-gray-600">Pressure</p>
              <p className="text-gray-900">{weather.pressure} hPa</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Sunrise className="h-5 w-5 text-orange-500" />
            <div>
              <p className="text-sm text-gray-600">Sunrise</p>
              <p className="text-gray-900">{formatTime(weather.sunrise, weather.timezone)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Sunset className="h-5 w-5 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Sunset</p>
              <p className="text-gray-900">{formatTime(weather.sunset, weather.timezone)}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
