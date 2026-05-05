// Airline logo helper. Uses Aviasales' pics.avs.io public CDN.
// Falls back to a navy chip with the IATA code if the network call fails.

export function airlineLogoUrl(iata, size = 'sq') {
  if (!iata) return null;
  // pics.avs.io supports arbitrary widthxheight; we use a 240x240 square for crisp retina.
  if (size === 'rect') return `https://pics.avs.io/240/80/${iata}.png`;
  return `https://pics.avs.io/120/120/${iata}.png`;
}

export function airlineLogoUrl2x(iata, size = 'sq') {
  if (!iata) return null;
  if (size === 'rect') return `https://pics.avs.io/240/80/${iata}@2x.png`;
  return `https://pics.avs.io/120/120/${iata}@2x.png`;
}
