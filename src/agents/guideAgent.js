// Local Guide Agent
// Returns top places and local tips for the destination.

export function guideAgent({ destination }) {
  const d = destination.toLowerCase();

  const knownSpots = {
    paris: ['Eiffel Tower', 'Louvre Museum', 'Montmartre', 'Seine River Cruise', 'Notre-Dame area'],
    tokyo: ['Shibuya Crossing', 'Senso-ji Temple', 'Tsukiji Outer Market', 'Shinjuku Gyoen', 'Akihabara'],
    bali: ['Uluwatu Temple', 'Ubud Monkey Forest', 'Tegallalang Rice Terraces', 'Seminyak Beach', 'Mount Batur'],
    dubai: ['Burj Khalifa', 'Dubai Mall', 'Old Dubai & Creek', 'Desert Safari', 'Palm Jumeirah'],
    goa: ['Baga Beach', 'Dudhsagar Falls', 'Fort Aguada', 'Anjuna Flea Market', 'Old Goa Churches'],
    kerala: ['Alleppey Backwaters', 'Munnar Tea Estates', 'Fort Kochi', 'Wayanad Wildlife', 'Varkala Cliff'],
    london: ['Tower of London', 'British Museum', 'Tower Bridge', 'Covent Garden', 'Hyde Park'],
    'new york': ['Central Park', 'Statue of Liberty', 'Times Square', 'Metropolitan Museum', 'Brooklyn Bridge'],
    rome: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Pantheon', 'Roman Forum'],
    kyoto: ['Fushimi Inari Shrine', 'Kinkaku-ji', 'Arashiyama Bamboo Grove', 'Gion District', 'Nijo Castle'],
  };

  const match = Object.keys(knownSpots).find((k) => d.includes(k));

  const places = match
    ? knownSpots[match]
    : [
        `Main square or central district of ${destination}`,
        `Most visited museum in ${destination}`,
        `Popular viewpoint or landmark`,
        `Famous local market`,
        `Signature natural attraction nearby`,
      ];

  const tips = [
    {
      category: 'Food',
      tip: `Try the signature local dish — ask a resident for their favorite hole-in-the-wall spot in ${destination}, not the tourist strip.`,
    },
    {
      category: 'Scams to avoid',
      tip: 'Avoid unmetered taxis and "free" tours that pressure tips. Confirm prices before ordering or riding.',
    },
    {
      category: 'Best time to visit',
      tip: 'Early morning (before 9 AM) for popular sites, and weekdays over weekends to skip crowds.',
    },
  ];

  return { places, tips };
}
