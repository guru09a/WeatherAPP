import { useState, useEffect } from 'react';
import { CloudIcon } from 'lucide-react';
import { WeatherSearch } from './components/WeatherSearch';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastList } from './components/ForecastList';
import { UnitToggle } from './components/UnitToggle';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Skeleton } from './components/ui/skeleton';
import { WeatherData, ForecastDay, TemperatureUnit } from './types/weather';
import { fetchWeatherByCity, fetchForecast, fetchWeatherByCoordinates } from './utils/weatherApi';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

const LAST_CITY_KEY = 'lastSearchedCity';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');

  // Load last searched city on mount
  useEffect(() => {
    const lastCity = localStorage.getItem(LAST_CITY_KEY);
    if (lastCity) {
      handleSearch(lastCity);
    } else {
      // Default to London
      handleSearch('London');
    }
  }, []);

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherByCity(city),
        fetchForecast(city),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      localStorage.setItem(LAST_CITY_KEY, city);
      toast.success(`Weather updated for ${weatherData.city}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const [weatherData, forecastData] = await Promise.all([
            fetchWeatherByCoordinates(latitude, longitude),
            fetchForecast('London'), // Using London as demo
          ]);

          setWeather(weatherData);
          setForecast(forecastData);
          localStorage.setItem(LAST_CITY_KEY, weatherData.city);
          toast.success(`Weather updated for your location`);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
          setError(errorMessage);
          toast.error(errorMessage);
        } finally {
          setIsLoading(false);
        }
      },
      (error) => {
        setIsLoading(false);
        let errorMessage = 'Unable to retrieve your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        
        setError(errorMessage);
        toast.error(errorMessage);
      }
    );
  };

  const handleRefresh = () => {
    if (weather) {
      handleSearch(weather.city);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">
      <Toaster />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <CloudIcon className="h-10 w-10 text-blue-600" />
            <h1 className="text-gray-900">Weather App</h1>
          </div>
          <p className="text-gray-600">Get real-time weather information for any city</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <WeatherSearch
            onSearch={handleSearch}
            onUseLocation={handleUseLocation}
            onRefresh={handleRefresh}
            isLoading={isLoading}
          />
        </div>

        {/* Unit Toggle */}
        <div className="mb-8">
          <UnitToggle unit={unit} onToggle={setUnit} />
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-8 max-w-2xl mx-auto">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {isLoading && !weather && (
          <div className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <Skeleton className="h-96 w-full" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-48 w-full" />
              ))}
            </div>
          </div>
        )}

        {/* Weather Content */}
        {weather && (
          <div className="space-y-8">
            {/* Current Weather */}
            <div className="max-w-2xl mx-auto">
              <CurrentWeather weather={weather} unit={unit} />
            </div>

            {/* Forecast */}
            {forecast.length > 0 && (
              <ForecastList forecast={forecast} unit={unit} />
            )}
          </div>
        )}

        {/* Demo Note */}
        {!isLoading && (
          <div className="mt-12 text-center text-sm text-gray-500">
            <p>Demo cities: London, Paris, New York, Tokyo, Sydney, Dubai</p>
            <p className="mt-2">
              Note: This is a demo with mock data. Replace API calls in{' '}
              <code className="bg-gray-100 px-2 py-1 rounded">utils/weatherApi.ts</code> with real OpenWeatherMap API
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
