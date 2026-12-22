// Single source for URLs and credentials. Environment variables override the
// defaults, which are the public demo values, so the suite runs with no setup.
const password = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const env = {
  uiBaseUrl: process.env.UI_BASE_URL ?? 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  users: {
    standard: { username: process.env.STANDARD_USER ?? 'standard_user', password },
    lockedOut: { username: process.env.LOCKED_USER ?? 'locked_out_user', password },
    problem: { username: process.env.PROBLEM_USER ?? 'problem_user', password },
  },
};
