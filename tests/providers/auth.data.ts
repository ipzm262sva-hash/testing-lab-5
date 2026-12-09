import authData from "../data/auth.data.json" with { type: "json" };

export const authDataProvider = [
  {
    name: "valid",
    credentials: authData.valid,
  },
  {
    name: "invalid",
    credentials: authData.invalid,
  },
  {
    name: "boundary",
    credentials: authData.boundary,
  },
];

export { authData };
