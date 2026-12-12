import type { Planet } from "#/types/planet.ts";

export const planets: Planet[] = [
  {
    name: "Mercury",
    mass: 0.33,
    diameter: 4879,
    density: 5429,
    gravity: 3.7,
    lengthOfDay: 4222.6,
    orbitalPeriod: 88,
    distanceFromSun: 57.9,
    meanTemperature: 167,
    moons: 0,
    facts: ["The closest planet to the Sun", "The smallest planet in the Solar System"]
  },

  {
    name: "Venus",
    mass: 4.87,
    diameter: 12104,
    density: 5243,
    gravity: 8.9,
    lengthOfDay: 2802,
    orbitalPeriod: 224.7,
    distanceFromSun: 108.2,
    meanTemperature: 464,
    moons: 0,
    facts: ["Has a day longer than its year", "Often called Earth's twin"]
  },

  {
    name: "Earth",
    mass: 5.97,
    diameter: 12756,
    density: 5514,
    gravity: 9.8,
    lengthOfDay: 24,
    orbitalPeriod: 365.2,
    distanceFromSun: 149.6,
    meanTemperature: 15,
    moons: 1,
    facts: ["The only known planet to support life", "About 71% of its surface is water"]
  },

  {
    name: "Mars",
    mass: 0.642,
    diameter: 6792,
    density: 3934,
    gravity: 3.7,
    lengthOfDay: 24.7,
    orbitalPeriod: 687,
    distanceFromSun: 228,
    meanTemperature: -65,
    moons: 2,
    facts: ["Has the tallest volcano and the largest canyon", "You could jump nearly 3 times higher"]
  },

  {
    name: "Jupiter",
    mass: 1898,
    diameter: 142984,
    density: 1326,
    gravity: 23.1,
    lengthOfDay: 9.9,
    orbitalPeriod: 4331,
    distanceFromSun: 778.5,
    meanTemperature: -110,
    moons: 95,
    facts: ["The largest planet in the Solar System", "More than 1,300 Earths could fit inside it"]
  },

  {
    name: "Saturn",
    mass: 568,
    diameter: 120536,
    density: 687,
    gravity: 9,
    lengthOfDay: 10.7,
    orbitalPeriod: 10747,
    distanceFromSun: 1432,
    meanTemperature: -140,
    moons: 274,
    facts: ["Light enough to float in water", "Visible to the naked eye since ancient times"]
  },

  {
    name: "Uranus",
    mass: 86.8,
    diameter: 51118,
    density: 1270,
    gravity: 8.7,
    lengthOfDay: 17.2,
    orbitalPeriod: 30589,
    distanceFromSun: 2867,
    meanTemperature: -195,
    moons: 28,
    facts: ["Rotates on its side", "Has the lowest recorded temperature at −224°C"]
  },

  {
    name: "Neptune",
    mass: 102,
    diameter: 49528,
    density: 1638,
    gravity: 11,
    lengthOfDay: 16.1,
    orbitalPeriod: 59800,
    distanceFromSun: 4515,
    meanTemperature: -200,
    moons: 16,
    facts: ["The farthest planet from the Sun", "Discovered through mathematical prediction"]
  },

  {
    name: "Pluto",
    mass: 0.013,
    diameter: 2376,
    density: 1850,
    gravity: 0.6,
    lengthOfDay: 153.3,
    orbitalPeriod: 90560,
    distanceFromSun: 5906.4,
    meanTemperature: -225,
    moons: 5,
    facts: ["Reclassified as a dwarf planet in 2006", "Takes about 248 Earth years to orbit the Sun"]
  }
];
