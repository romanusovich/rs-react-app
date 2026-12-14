import type { Units } from '../types/unit';

interface RadioGroupProps {
  unit: Units;
  onChange: (unit: Units) => void;
}

export function RadioGroup({ unit, onChange }: RadioGroupProps) {
  return (
    <div className="radio-group">
      <label>
        <input
          type="radio"
          name="temperature-unit"
          value="metric"
          checked={unit === 'metric'}
          onChange={() => onChange('metric')}
        />
        °C
      </label>
      <label>
        <input
          type="radio"
          name="temperature-unit"
          value="imperial"
          checked={unit === 'imperial'}
          onChange={() => onChange('imperial')}
        />
        °F
      </label>
    </div>
  );
}
