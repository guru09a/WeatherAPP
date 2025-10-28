import { Cloud, CloudRain, Sun, CloudSnow } from 'lucide-react';
import { Card } from './ui/card';
import { ForecastDay, TemperatureUnit } from '../types/weather';
import { celsiusToFahrenheit } from '../utils/weatherApi';

interface ForecastListProps {
  forecast: ForecastDay[];
  unit: TemperatureUnit;
}

const getWeatherIcon = (condition: string) => {
  switch (condition.toLowerCase()) {
    case 'clear':
      return <Sun className="h-8 w-8 text-yellow-500" />;
    case 'rain':
      return <CloudRain className="h-8 w-8 text-blue-500" />;
    case 'snow':
      return <CloudSnow className="h-8 w-8 text-blue-300" />;
    case 'clouds':
      return <Cloud className="h-8 w-8 text-gray-400" />;
    default:
      return <Cloud className="h-8 w-8 text-gray-400" />;
  }
};

export function ForecastList({ forecast, unit }: ForecastListProps) {
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <div className="space-y-4">
      <h3 className="text-gray-900 text-center">5-Day Forecast</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.map((day, index) => {
          const tempMin = unit === 'celsius' ? day.tempMin : celsiusToFahrenheit(day.tempMin);
          const tempMax = unit === 'celsius' ? day.tempMax : celsiusToFahrenheit(day.tempMax);

          return (
            <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
              <p className="text-sm text-gray-600 mb-3">
                {day.date}
              </p>
              
              <div className="flex justify-center mb-3">
                {getWeatherIcon(day.condition)}
              </div>
              
              <p className="text-sm text-gray-600 capitalize mb-2">
                {day.condition}
              </p>
              
              <div className="flex justify-center gap-2">
                <span className="text-gray-900">
                  {Math.round(tempMax)}{unitSymbol}
                </span>
                <span className="text-gray-500">
                  {Math.round(tempMin)}{unitSymbol}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
