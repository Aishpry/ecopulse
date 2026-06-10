
export const EMISSION_FACTORS = {
  TRAVEL: {
    CAR: 0.17, // kg CO2 per km (Average mid-sized car)
    BUS: 0.08, // kg CO2 per km (Average public transit)
    BIKE: 0,   // kg CO2 per km
    WALK: 0,   // kg CO2 per km
  },
  MEALS: {
    NON_VEG: 2.8, // kg CO2 per meal (High impact)
    VEG: 0.8,     // kg CO2 per meal (Low impact)
    VEGAN: 0.4,   // kg CO2 per meal (Very low impact)
  },
  ENERGY: {
    ELECTRICITY_KWH: 0.45, // kg CO2 per kWh (Average grid mix)
  }
};

export const FOOTPRINT_THRESHOLDS = {
  LOW: 4,     // Green if <= 4kg daily
  MEDIUM: 10,  // Yellow if <= 10kg daily
  HIGH: 15,    // Red if > 10kg daily
};
