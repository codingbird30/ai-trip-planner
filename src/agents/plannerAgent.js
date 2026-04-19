// Planner Agent
// Takes trip input and returns a day-wise itinerary array.
// Deterministic logic — no real AI needed unless you plug in an API.

export function plannerAgent({ destination, days, style }) {
  const styleActivities = {
    Relaxed: {
      morning: [
        'Leisurely breakfast at a local café',
        'Slow walk through the old town',
        'Visit a quiet garden or park',
      ],
      afternoon: [
        'Spa or wellness session',
        'Read by the waterfront',
        'Casual lunch with a view',
      ],
      evening: [
        'Sunset viewpoint',
        'Quiet dinner at a neighborhood restaurant',
        'Early night in',
      ],
    },
    Adventure: {
      morning: [
        'Hiking trail or trek',
        'Water sports session',
        'Cycling tour of the outskirts',
      ],
      afternoon: [
        'Rock climbing or zip-lining',
        'Kayaking or paddleboarding',
        'Off-road jeep safari',
      ],
      evening: [
        'Night trek or bonfire',
        'Street food tour',
        'Local adventure sports hub',
      ],
    },
    Cultural: {
      morning: [
        'Visit main museum or heritage site',
        'Guided historical walking tour',
        'Local art gallery',
      ],
      afternoon: [
        'Traditional craft workshop',
        'Temple or monument visit',
        'Cultural performance',
      ],
      evening: [
        'Local theater or music show',
        'Dinner at a heritage restaurant',
        'Night market stroll',
      ],
    },
  };

  const pool = styleActivities[style] || styleActivities.Cultural;
  const itinerary = [];

  for (let i = 1; i <= days; i++) {
    let title;
    let activities;

    if (i === 1) {
      title = 'Arrival & Orientation';
      activities = [
        `Arrive in ${destination} and check into accommodation`,
        'Short neighborhood walk to get oriented',
        pool.evening[i % pool.evening.length],
      ];
    } else if (i === days && days > 1) {
      title = 'Leisure & Departure';
      activities = [
        'Souvenir shopping at a local market',
        'Final meal at a recommended spot',
        'Pack up and head to the airport / next stop',
      ];
    } else {
      title = i === 2 ? 'Major Attractions' : `Exploration — Day ${i}`;
      activities = [
        pool.morning[i % pool.morning.length],
        pool.afternoon[i % pool.afternoon.length],
        pool.evening[i % pool.evening.length],
      ];
    }

    itinerary.push({ day: i, title, activities });
  }

  return itinerary;
}
