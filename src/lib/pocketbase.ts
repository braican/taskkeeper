import PocketBase from 'pocketbase';
import { POCKETBASE_URL } from './pocketbase-url';

const pb = new PocketBase(POCKETBASE_URL);

pb.authStore.onChange(() => {
  document.cookie = pb.authStore.exportToCookie({ httpOnly: false, maxAge: 2592000 }); // 30 days
});

export default pb;
