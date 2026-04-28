// frontend/src/api/queryApi.ts
import axios from 'axios';

const BASE_URL = '/api/v1';

export const clientApi = axios.create({
  baseURL: BASE_URL,
  // headers: {
  //   'Content-Type': 'application/json',
  // },
});
