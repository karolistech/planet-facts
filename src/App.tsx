import "#/App.css";

import { planets } from "#/data/planets.ts";

export default function App() {
  const format = (value: number) => value.toLocaleString("en-US").replace("-", "\u2212");

  return (
    <div className="app">
      <table className="table">
        <caption className="table__caption">
          Planets of the Solar System<sup>[1]</sup>
        </caption>

        <thead>
          <tr className="table__row">
            <th className="table__header table__header--sticky">Name</th>
            <th className="table__header">Mass (10<sup>24</sup> kg)</th>
            <th className="table__header">Diameter (km)</th>
            <th className="table__header">Density (kg/m<sup>3</sup>)</th>
            <th className="table__header">Gravity (m/s<sup>2</sup>)</th>
            <th className="table__header">Length of Day (hours)</th>
            <th className="table__header">Orbital Period (days)</th>
            <th className="table__header">Distance from Sun (10<sup>6</sup> km)</th>
            <th className="table__header">Mean Temperature (°C)</th>
            <th className="table__header">Number of Moons</th>
            <th className="table__header table__header--facts">Facts</th>
          </tr>
        </thead>

        <tbody>
          {planets.map(planet => (
            <tr key={planet.name} className="table__row">
              <th className="table__header table__header--row">{planet.name}</th>
              <td className="table__cell">{format(planet.mass)}</td>
              <td className="table__cell">{format(planet.diameter)}</td>
              <td className="table__cell">{format(planet.density)}</td>
              <td className="table__cell">{planet.gravity}</td>
              <td className="table__cell">{format(planet.lengthOfDay)}</td>
              <td className="table__cell">{format(planet.orbitalPeriod)}</td>
              <td className="table__cell">{format(planet.distanceFromSun)}</td>
              <td className="table__cell">{format(planet.meanTemperature)}</td>
              <td className="table__cell">{planet.moons}</td>
              <td className="table__cell">
                <ul className="table__facts">
                  {planet.facts.map(fact => (
                    <li key={fact} className="table__fact">{fact}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ol className="sources">
        <li className="source">
          <span className="source__marker">[1]</span>

          <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" className="source__link" target="_blank">
            NASA Planetary Fact Sheet
          </a>
        </li>
      </ol>
    </div>
  );
}
