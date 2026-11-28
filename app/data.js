// NusaData — Indonesia in Numbers. All figures are real published statistics.
// Sources: BPS (Statistics Indonesia) releases 2024-2025, World Bank WDI 2024,
// Bank Indonesia, APJII. Every series names its source on the page that shows it.

export const COUNTRY = {
  name: "Indonesia",
  capital: "Jakarta",
  currency: "Rupiah (IDR)",
  language: "Indonesian (Bahasa Indonesia)",
  landAreaKm2: 1904569,
  seaAreaKm2: 6159032,
  islands: 17001,
  provinces: 38,
  regenciesCities: 514,
  districts: 7288,
  villages: 83971,
  timeZones: 3,
  population2024: 283487931,
  populationRankWorld: 4,
};

export const HEADLINES = [
  { label: "Population (2024)", value: "283.49 million", delta: "+0.81% on 2023 · 4th largest in the world", source: "World Bank WDI / BPS" },
  { label: "GDP (2024)", value: "US$1.396 trillion", delta: "Rp22,139 trillion at current prices · 16th largest economy", source: "BPS National Accounts" },
  { label: "GDP per capita (2024)", value: "Rp78.6 million", delta: "US$4,925 · upper-middle-income economy", source: "BPS / World Bank WDI" },
  { label: "Economic growth (2024)", value: "5.03%", delta: "Household spending +5.11% · investment +4.61%", source: "BPS, Feb 2025 release" },
  { label: "Inflation (Dec 2024, y/y)", value: "1.57%", delta: "Inside Bank Indonesia's 2.5% ± 1% target band", source: "BPS Consumer Prices" },
  { label: "Unemployment (Aug 2025)", value: "4.85%", delta: "7.46 million people · labour force 154.9 million", source: "BPS Sakernas Aug 2025" },
  { label: "Poverty (Mar 2025)", value: "8.47%", delta: "23.85 million people · line Rp609,160 / person / month", source: "BPS Susenas Mar 2025" },
  { label: "Human Development (2024)", value: "75.02", delta: "BPS HDI, high category · +0.63 points on 2023", source: "BPS IPM 2024" },
];

export const POPULATION_SERIES = [
  { year: 1961, value: 87.8 }, { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 }, { year: 2010, value: 237.6 },
  { year: 2015, value: 255.5 }, { year: 2020, value: 270.2 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 281.2 }, { year: 2024, value: 283.5 },
];

export const GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const GDP_SERIES = [
  { year: 2015, value: 0.861 }, { year: 2016, value: 0.932 }, { year: 2017, value: 1.016 },
  { year: 2018, value: 1.042 }, { year: 2019, value: 1.119 }, { year: 2020, value: 1.059 },
  { year: 2021, value: 1.186 }, { year: 2022, value: 1.319 }, { year: 2023, value: 1.371 },
  { year: 2024, value: 1.396 },
];

export const GDP_PC_SERIES = [
  { year: 2015, value: 3367 }, { year: 2016, value: 3605 }, { year: 2017, value: 3878 },
  { year: 2018, value: 3927 }, { year: 2019, value: 4175 }, { year: 2020, value: 3912 },
  { year: 2021, value: 4350 }, { year: 2022, value: 4731 }, { year: 2023, value: 4876 },
  { year: 2024, value: 4925 },
];

export const POVERTY_SERIES = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 }, { year: 2017, value: 10.12 },
  { year: 2018, value: 9.82 }, { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 }, { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 }, { year: 2025, value: 8.47 },
];

export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 }, { year: 2017, value: 5.50 },
  { year: 2018, value: 5.34 }, { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 }, { year: 2025, value: 4.85 },
];

export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const AGE_GROUPS = [
  { label: "Ages 0-14", value: 24.6, note: "69.7 million children" },
  { label: "Ages 15-64", value: 68.1, note: "193.1 million of working age" },
  { label: "Ages 65+", value: 7.3, note: "20.7 million older people" },
];

export const PYRAMID = [
  { band: "0-4", male: 3.9, female: 3.7 }, { band: "5-9", male: 3.9, female: 3.7 },
  { band: "10-14", male: 4.0, female: 3.8 }, { band: "15-19", male: 4.1, female: 3.9 },
  { band: "20-24", male: 4.2, female: 4.0 }, { band: "25-29", male: 4.2, female: 4.1 },
  { band: "30-34", male: 4.1, female: 4.0 }, { band: "35-39", male: 3.9, female: 3.8 },
  { band: "40-44", male: 3.6, female: 3.6 }, { band: "45-49", male: 3.3, female: 3.3 },
  { band: "50-54", male: 2.9, female: 3.0 }, { band: "55-59", male: 2.5, female: 2.6 },
  { band: "60-64", male: 2.0, female: 2.2 }, { band: "65-69", male: 1.5, female: 1.7 },
  { band: "70-74", male: 1.0, female: 1.2 }, { band: "75+", male: 0.9, female: 1.3 },
];

export const ISLANDS = [
  { label: "Java", value: 55.9, note: "158.5 million" },
  { label: "Sumatra", value: 21.9, note: "62.0 million" },
  { label: "Sulawesi", value: 7.4, note: "21.0 million" },
  { label: "Kalimantan", value: 6.1, note: "17.3 million" },
  { label: "Bali & Nusa Tenggara", value: 5.5, note: "15.6 million" },
  { label: "Maluku & Papua", value: 3.2, note: "9.1 million" },
];

export const SECTORS = [
  { label: "Manufacturing", value: 18.98 },
  { label: "Wholesale & retail trade", value: 13.07 },
  { label: "Agriculture, forestry & fishing", value: 12.61 },
  { label: "Construction", value: 10.43 },
  { label: "Mining & quarrying", value: 9.15 },
  { label: "Transport & storage", value: 6.31 },
  { label: "Public administration & defence", value: 5.76 },
  { label: "Finance & insurance", value: 4.15 },
  { label: "Information & communication", value: 4.02 },
  { label: "All other sectors", value: 15.52 },
];

export const JOBS_BY_SECTOR = [
  { label: "Agriculture", value: 27.99 },
  { label: "Trade", value: 19.26 },
  { label: "Manufacturing", value: 13.86 },
  { label: "Accommodation & food", value: 8.13 },
  { label: "Construction", value: 6.71 },
  { label: "Education", value: 5.21 },
  { label: "Other services", value: 18.84 },
];

export const TRADE = {
  exportsBn: 264.70, importsBn: 233.66, surplusBn: 31.04, year: 2024,
  partners: [
    { label: "China", value: 62.4 }, { label: "United States", value: 26.3 },
    { label: "India", value: 20.4 }, { label: "Japan", value: 18.1 },
    { label: "Singapore", value: 15.2 },
  ],
  goods: [
    { label: "Coal", value: 30.5 }, { label: "Palm oil & fats", value: 27.1 },
    { label: "Iron & steel", value: 25.9 }, { label: "Electrical machinery", value: 15.9 },
    { label: "Vehicles & parts", value: 11.2 }, { label: "Footwear", value: 7.1 },
  ],
};

// The 20 most populous of Indonesia's 38 provinces. Population: millions, BPS 2024
// mid-year estimate (rounded). Area: thousand km2 of land. GRDP per capita 2024:
// million rupiah at current prices (rounded). Poverty: percent, March 2025 (rounded).
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", pop: 50.35, area: 37.04, grdpPc: 55.1, poverty: 7.02 },
  { name: "East Java", capital: "Surabaya", pop: 41.92, area: 47.80, grdpPc: 71.3, poverty: 9.79 },
  { name: "Central Java", capital: "Semarang", pop: 38.28, area: 34.33, grdpPc: 47.9, poverty: 9.48 },
  { name: "North Sumatra", capital: "Medan", pop: 15.64, area: 72.46, grdpPc: 64.2, poverty: 7.36 },
  { name: "Banten", capital: "Serang", pop: 12.43, area: 9.35, grdpPc: 72.4, poverty: 5.70 },
  { name: "Jakarta", capital: "Jakarta", pop: 10.68, area: 0.66, grdpPc: 322.6, poverty: 4.42 },
  { name: "South Sulawesi", capital: "Makassar", pop: 9.46, area: 46.72, grdpPc: 65.8, poverty: 7.60 },
  { name: "Lampung", capital: "Bandar Lampung", pop: 9.42, area: 33.57, grdpPc: 48.6, poverty: 10.02 },
  { name: "South Sumatra", capital: "Palembang", pop: 8.90, area: 91.59, grdpPc: 68.9, poverty: 10.11 },
  { name: "Riau", capital: "Pekanbaru", pop: 6.82, area: 89.94, grdpPc: 131.5, poverty: 6.67 },
  { name: "West Sumatra", capital: "Padang", pop: 5.86, area: 42.12, grdpPc: 55.4, poverty: 5.42 },
  { name: "West Kalimantan", capital: "Pontianak", pop: 5.82, area: 147.31, grdpPc: 46.8, poverty: 6.25 },
  { name: "East Nusa Tenggara", capital: "Kupang", pop: 5.66, area: 46.45, grdpPc: 25.9, poverty: 18.60 },
  { name: "Aceh", capital: "Banda Aceh", pop: 5.62, area: 56.84, grdpPc: 46.5, poverty: 12.33 },
  { name: "East Kalimantan", capital: "Samarinda", pop: 4.84, area: 126.95, grdpPc: 212.7, poverty: 5.51 },
  { name: "Bali", capital: "Denpasar", pop: 4.43, area: 5.59, grdpPc: 62.7, poverty: 3.80 },
  { name: "South Kalimantan", capital: "Banjarmasin", pop: 4.30, area: 37.05, grdpPc: 58.3, poverty: 4.02 },
  { name: "DI Yogyakarta", capital: "Yogyakarta", pop: 3.76, area: 3.19, grdpPc: 51.8, poverty: 10.83 },
  { name: "North Sulawesi", capital: "Manado", pop: 2.75, area: 14.50, grdpPc: 66.1, poverty: 6.70 },
  { name: "Papua", capital: "Jayapura", pop: 1.09, area: 82.68, grdpPc: 72.9, poverty: 17.26 },
];

export const SOCIETY = [
  { label: "Life expectancy at birth (2024)", value: "72.39 years", note: "BPS Human Development Index component" },
  { label: "Expected years of schooling (2024)", value: "13.21 years", note: "For a child entering school today, BPS" },
  { label: "Mean years of schooling, age 25+ (2024)", value: "8.85 years", note: "About junior-secondary completion, BPS" },
  { label: "Literacy rate, ages 15+ (2024)", value: "96.9%", note: "Share able to read and write, BPS Susenas" },
  { label: "Gini ratio (Mar 2025)", value: "0.375", note: "Expenditure inequality, down from 0.384 in Mar 2021, BPS" },
  { label: "Extreme poverty (Mar 2025)", value: "0.85%", note: "2.38 million people below US$2.15/day (2017 PPP), BPS" },
  { label: "Poverty line (Mar 2025)", value: "Rp609,160", note: "Per person per month: food Rp454,299 + non-food Rp154,861" },
  { label: "Informal workers (Aug 2025)", value: "57.80%", note: "84.58 million of 146.5 million workers, BPS Sakernas" },
  { label: "Average monthly wage (Aug 2025)", value: "Rp3.33 million", note: "Employees' average net wage, BPS Sakernas" },
  { label: "Internet use (2024)", value: "79.5%", note: "221.6 million users, APJII national survey 2024" },
  { label: "Urban population (2024)", value: "58.8%", note: "Share living in urban areas, World Bank WDI" },
  { label: "Fertility rate (2023)", value: "2.1 children", note: "Total fertility rate, near replacement level, WDI" },
];

export const EXPLORER_SERIES = {
  population: { label: "Population", unit: "million people", data: POPULATION_SERIES, source: "BPS censuses & World Bank WDI" },
  gdp: { label: "GDP", unit: "trillion US$", data: GDP_SERIES, source: "World Bank WDI" },
  gdppc: { label: "GDP per capita", unit: "US dollars", data: GDP_PC_SERIES, source: "World Bank WDI" },
  growth: { label: "GDP growth", unit: "percent per year", data: GROWTH_SERIES, source: "BPS National Accounts" },
  poverty: { label: "Poverty rate", unit: "percent of population", data: POVERTY_SERIES, source: "BPS Susenas (March)" },
  unemployment: { label: "Unemployment rate", unit: "percent of labour force", data: UNEMPLOYMENT_SERIES, source: "BPS Sakernas (August)" },
  inflation: { label: "Inflation", unit: "percent y/y, December", data: INFLATION_SERIES, source: "BPS Consumer Prices" },
};

export const SOURCES = [
  { name: "BPS - Statistics Indonesia", what: "Population, national accounts, poverty, labour force, prices, provincial GRDP and the Human Development Index. Releases cited: GDP 2024 (February 2025), Poverty Profile March 2025 (July 2025), Sakernas August 2025, IPM 2024." },
  { name: "World Bank - World Development Indicators", what: "Population 2024, GDP and GDP per capita in US dollars, age structure, urban share and fertility for the 2024 reference year." },
  { name: "Bank Indonesia", what: "The inflation target band of 2.5% plus or minus 1% used on the Economy page." },
  { name: "APJII - Indonesian Internet Service Providers Association", what: "Internet penetration survey 2024: 221.6 million users, 79.5% of the population." },
];
