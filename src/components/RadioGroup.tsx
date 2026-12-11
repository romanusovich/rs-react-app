export function RadioGroup() {
  return (
    <div className="radio-group">
      <label>
        <input type="radio" name="temperature-unit" value="C" defaultChecked />
        °C
      </label>
      <label>
        <input type="radio" name="temperature-unit" value="F" />
        °F
      </label>
    </div>
  );
}
