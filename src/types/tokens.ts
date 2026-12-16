export const tokens = {
  "color": {
    "gold": {},
    "black": {},
    "ivory": {},
    "sand": {},
    "cream": {},
    "ink": {},
    "green": {},
    "amber": {},
    "red": {}
  },
  "radius": {},
  "shadow": {},
  "space": {},
  "font": {
    "family": {},
    "size": {},
    "weight": {}
  }
} as const;

export type TokenName = keyof typeof tokens;
