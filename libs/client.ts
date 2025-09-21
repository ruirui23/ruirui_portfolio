// libs/client.ts
import { createClient } from 'microcms-js-sdk';

export const client = createClient({
  serviceDomain: 'ruirui', // 例: 'myblog'
  apiKey: process.env.API_KEY!,
});