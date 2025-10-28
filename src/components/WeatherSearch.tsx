import { useState } from 'react';
import { Search, MapPin, RefreshCw } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  onUseLocation: () => void;
  onRefresh: () => void;
  isLoading: boolean;
}

export function WeatherSearch({ onSearch, onUseLocation, onRefresh, isLoading }: WeatherSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchQuery('');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search for a city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            disabled={isLoading}
          />
        </div>
        <Button type="submit" disabled={isLoading || !searchQuery.trim()}>
          Search
        </Button>
      </form>
      
      <div className="flex gap-2 justify-center">
        <Button
          variant="outline"
          size="sm"
          onClick={onUseLocation}
          disabled={isLoading}
        >
          <MapPin className="h-4 w-4 mr-2" />
          Use My Location
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
    </div>
  );
}
