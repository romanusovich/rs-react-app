import type { TemperatureUnit } from '../types/unit';

interface RadioGroupProps {
  unit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
}

export function RadioGroup({ unit, onChange }: RadioGroupProps) {
  return (
    <div className="radio-group">
      <label>
        <input
          type="radio"
          name="temperature-unit"
          value="C"
          checked={unit === 'C'}
          onChange={() => onChange('C')}
        />
        °C
      </label>
      <label>
        <input
          type="radio"
          name="temperature-unit"
          value="F"
          checked={unit === 'F'}
          onChange={() => onChange('F')}
        />
        °F
      </label>
    </div>
  );
}
