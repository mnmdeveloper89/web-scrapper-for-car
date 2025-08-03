import React, { useState } from 'react';

function CarSelectionForm() {
  // Definisanje state-a za sve inpute
  const [carBrand, setCarBrand] = useState('');
  const [carYear, setCarYear] = useState('');
  const [engineCapacity, setEngineCapacity] = useState('');
  const [fuelType, setFuelType] = useState('');

  // Generisanje niza za godine od 2024 do 1970
  const years = [];
  for (let year = 2024; year >= 1970; year--) {
    years.push(year);
  }

  // Funkcija za submit forme
  const handleSubmit = (event) => {
    event.preventDefault();
    // Ovdje možete obraditi ili poslati podatke na server
    console.log('Izabrana marka automobila:', carBrand);
    console.log('Izabrana godina automobila:', carYear);
    console.log('Izabrana kubikaža motora:', engineCapacity);
    console.log('Izabrani tip goriva:', fuelType);
  };

  return (
    <div>
      <h2>Forma za selekciju automobila</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Marka automobila:</label>
          <select value={carBrand} onChange={(e) => setCarBrand(e.target.value)}>
            <option value="">Izaberite marku</option>
            <option value="vw">VW</option>
            <option value="audi">Audi</option>
            <option value="bmw">BMW</option>
            <option value="mercedes">Mercedes</option>
            <option value="hyndai">Hyndai</option>
            <option value="jaguar">Jaguar</option>
            {/* Dodajte još marke po potrebi */}
          </select>
        </div>
        <div>
          <label>Godište:</label>
          <select value={carYear} onChange={(e) => setCarYear(e.target.value)}>
            <option value="">Izaberite godinu</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Kubikaža motora:</label>
          <input
            type="number"
            placeholder="Unesite kubikažu"
            value={engineCapacity}
            onChange={(e) => setEngineCapacity(e.target.value)}
          />
        </div>
        <div>
          <label>Tip goriva:</label>
          <select value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
            <option value="">Izaberite tip goriva</option>
            <option value="petrol">Benzin</option>
            <option value="diesel">Dizel</option>
            <option value="electric">Električni</option>
            <option value="hybrid">Hibrid</option>
          </select>
        </div>
        <button type="submit">Pošalji</button>
      </form>
    </div>
  );
}

export default CarSelectionForm;
