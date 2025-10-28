import { TemperatureUnit } from '../types/weather';
import { Button } from './ui/button';

interface UnitToggleProps {
  unit: TemperatureUnit;
  onToggle: (unit: TemperatureUnit) => void;
}

export function UnitToggle({ unit, onToggle }: UnitToggleProps) {
  return (
    <div className="flex gap-2 justify-center">
      <Button
        variant={unit === 'celsius' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onToggle('celsius')}
      >
        °C
      </Button>
      <Button
        variant={unit === 'fahrenheit' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onToggle('fahrenheit')}
      >
        °F
      </Button>
    </div>
  );
}
