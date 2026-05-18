export const TWILIGHT_ATMOSPHERES = {
  hero:      { hue: 228, sat: '62%', l: '67%', name: 'Indigo'  },
  metrics:   { hue: 275, sat: '55%', l: '66%', name: 'Violet'  },
  services:  { hue: 325, sat: '55%', l: '61%', name: 'Rose'    },
  usecases:  { hue: 22,  sat: '72%', l: '68%', name: 'Peach'   },
  process:   { hue: 0,   sat: '68%', l: '65%', name: 'Coral'   },
  contact:   { hue: 278, sat: '50%', l: '68%', name: 'Mauve'   },
} as const;

export type AtmosphereKey = keyof typeof TWILIGHT_ATMOSPHERES;
