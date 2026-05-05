// Mock flight data
const TODAY = new Date().toISOString().slice(0, 10);
export const ALL_FLIGHTS = [
  // Arrivals
  { id: 'NKC204', dir: 'arr', time: '06:45', flight: 'NKC204', airline: 'Mauritania Airlines', airlineCode: 'L6', city: 'Casablanca', iata: 'CMN', terminal: 'T1', gate: 'A3', status: 'landed', date: TODAY, aircraft: 'Boeing 737-800', estimated: '06:42', actual: '06:42', baggage: '03' },
  { id: 'AF727', dir: 'arr', time: '09:10', flight: 'AF727', airline: 'Air France', airlineCode: 'AF', city: 'Paris', iata: 'CDG', terminal: 'T1', gate: 'A7', status: 'on-time', date: TODAY, aircraft: 'Airbus A330-300', estimated: '09:10', actual: null, baggage: '05' },
  { id: 'TK561', dir: 'arr', time: '11:35', flight: 'TK561', airline: 'Turkish Airlines', airlineCode: 'TK', city: 'Istanbul', iata: 'IST', terminal: 'T1', gate: 'A2', status: 'delayed', date: TODAY, aircraft: 'Airbus A321neo', estimated: '12:05', actual: null, baggage: null },
  { id: 'EK761', dir: 'arr', time: '13:20', flight: 'EK761', airline: 'Emirates', airlineCode: 'EK', city: 'Dubai', iata: 'DXB', terminal: 'T2', gate: 'B5', status: 'on-time', date: TODAY, aircraft: 'Boeing 777-300ER', estimated: '13:20', actual: null, baggage: null },
  { id: 'AT507', dir: 'arr', time: '14:15', flight: 'AT507', airline: 'Royal Air Maroc', airlineCode: 'AT', city: 'Casablanca', iata: 'CMN', terminal: 'T1', gate: 'A4', status: 'boarding', date: TODAY, aircraft: 'Boeing 737-800', estimated: '14:15', actual: null, baggage: null },
  { id: 'HC401', dir: 'arr', time: '16:00', flight: 'HC401', airline: 'Air Senegal', airlineCode: 'HC', city: 'Dakar', iata: 'DKR', terminal: 'T1', gate: 'A6', status: 'on-time', date: TODAY, aircraft: 'Airbus A319', estimated: '16:00', actual: null, baggage: null },
  { id: 'IB3445', dir: 'arr', time: '17:30', flight: 'IB3445', airline: 'Iberia', airlineCode: 'IB', city: 'Madrid', iata: 'MAD', terminal: 'T1', gate: 'A1', status: 'cancelled', date: TODAY, aircraft: 'Airbus A320', estimated: '—', actual: null, baggage: null },
  { id: 'SV735', dir: 'arr', time: '19:55', flight: 'SV735', airline: 'Saudia', airlineCode: 'SV', city: 'Jeddah', iata: 'JED', terminal: 'T2', gate: 'B2', status: 'on-time', date: TODAY, aircraft: 'Airbus A330-300', estimated: '19:55', actual: null, baggage: null },
  { id: 'AH4002', dir: 'arr', time: '21:30', flight: 'AH4002', airline: 'Air Algérie', airlineCode: 'AH', city: 'Algiers', iata: 'ALG', terminal: 'T1', gate: 'A8', status: 'on-time', date: TODAY, aircraft: 'Boeing 737-800', estimated: '21:30', actual: null, baggage: null },
  // Departures
  { id: 'NKC205', dir: 'dep', time: '07:50', flight: 'NKC205', airline: 'Mauritania Airlines', airlineCode: 'L6', city: 'Casablanca', iata: 'CMN', terminal: 'T1', gate: 'A3', status: 'boarding', date: TODAY, aircraft: 'Boeing 737-800', estimated: '07:50', actual: null },
  { id: 'AF728', dir: 'dep', time: '10:25', flight: 'AF728', airline: 'Air France', airlineCode: 'AF', city: 'Paris', iata: 'CDG', terminal: 'T1', gate: 'A7', status: 'on-time', date: TODAY, aircraft: 'Airbus A330-300', estimated: '10:25', actual: null },
  { id: 'TK562', dir: 'dep', time: '12:50', flight: 'TK562', airline: 'Turkish Airlines', airlineCode: 'TK', city: 'Istanbul', iata: 'IST', terminal: 'T1', gate: 'A2', status: 'delayed', date: TODAY, aircraft: 'Airbus A321neo', estimated: '13:30', actual: null },
  { id: 'EK762', dir: 'dep', time: '14:40', flight: 'EK762', airline: 'Emirates', airlineCode: 'EK', city: 'Dubai', iata: 'DXB', terminal: 'T2', gate: 'B5', status: 'on-time', date: TODAY, aircraft: 'Boeing 777-300ER', estimated: '14:40', actual: null },
  { id: 'HC402', dir: 'dep', time: '17:10', flight: 'HC402', airline: 'Air Senegal', airlineCode: 'HC', city: 'Dakar', iata: 'DKR', terminal: 'T1', gate: 'A6', status: 'on-time', date: TODAY, aircraft: 'Airbus A319', estimated: '17:10', actual: null },
  { id: 'IB3446', dir: 'dep', time: '18:35', flight: 'IB3446', airline: 'Iberia', airlineCode: 'IB', city: 'Madrid', iata: 'MAD', terminal: 'T1', gate: 'A1', status: 'on-time', date: TODAY, aircraft: 'Airbus A320', estimated: '18:35', actual: null },
  { id: 'SV736', dir: 'dep', time: '21:15', flight: 'SV736', airline: 'Saudia', airlineCode: 'SV', city: 'Jeddah', iata: 'JED', terminal: 'T2', gate: 'B2', status: 'on-time', date: TODAY, aircraft: 'Airbus A330-300', estimated: '21:15', actual: null },
  { id: 'AH4003', dir: 'dep', time: '23:00', flight: 'AH4003', airline: 'Air Algérie', airlineCode: 'AH', city: 'Algiers', iata: 'ALG', terminal: 'T1', gate: 'A8', status: 'on-time', date: TODAY, aircraft: 'Boeing 737-800', estimated: '23:00', actual: null },
];

export const STATUS_META = {
  'on-time': { label: 'On Time', cls: 'st-green' },
  'delayed': { label: 'Delayed', cls: 'st-orange' },
  'boarding': { label: 'Boarding', cls: 'st-blue' },
  'landed': { label: 'Landed', cls: 'st-grey' },
  'cancelled': { label: 'Cancelled', cls: 'st-red' },
};

export function getFlight(id) {
  return ALL_FLIGHTS.find((f) => f.id === id);
}
