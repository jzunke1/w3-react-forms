import { useState } from 'react'
import './App.css'
import Country from './components/Country'
import NewCountry from './components/NewCountry'

const medals = [
  { id: 1, name: "gold" },
  { id: 2, name: "silver" },
  { id: 3, name: "bronze" },
];

function App() {
const [countries, setCountries] = useState([
  { id: 1, name: "United States", gold: 2, silver: 2, bronze: 3 },
  { id: 2, name: "China", gold: 3, silver: 1, bronze: 0 },
  { id: 3, name: "France", gold: 0, silver: 2, bronze: 2 },
]);

  function deleteCountry(id) {
    setCountries((currentCountries) => 
      currentCountries.filter((country) => country.id !== id)
    )
  }

    function addCountry(countryName) {
      const newCountry = {
        id: countries.length > 0 ? Math.max(...countries.map(c => c.id)) + 1 : 1,
        name: countryName,
        gold: 0,
        silver: 0,
        bronze: 0,
      }
      setCountries((currentCountries) => [...currentCountries, newCountry])
    }

  function updateMedalCount(countryId, medalType, change) {
    setCountries((currentCountries) =>
      currentCountries.map((country) =>
        country.id === countryId
          ? { ...country, [medalType]: Math.max(0, country[medalType] + change) }
          : country
      )
    );
  }

  function getTotalMedalCount() {
    return countries.reduce((total, country) => 
      total + country.gold + country.silver + country.bronze, 0);
  }

  return (
    <>
      <div className="total-medals-header">
        <h1>Total Medals: {getTotalMedalCount()}</h1>
      </div>
      <main className="app">
        {countries.map((country) => (
          <Country 
            key={country.id}
            id={country.id}
            name={country.name}
            gold={country.gold}
            silver={country.silver}
            bronze={country.bronze}
            medals={medals}
            onDelete={deleteCountry}
            onUpdateMedal={updateMedalCount}
          />
        ))}
      </main>
      <NewCountry onAdd={addCountry} />
    </>
  )
}

export default App
