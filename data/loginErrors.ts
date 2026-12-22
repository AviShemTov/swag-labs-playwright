import { env } from '../config/env';

export const loginErrorCases = [
  {
    title: 'locked out user is rejected',
    user: env.users.lockedOut,
    error: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    title: 'empty username shows a validation error',
    user: { username: '', password: env.users.standard.password },
    error: 'Epic sadface: Username is required',
  },
];
