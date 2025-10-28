import { ApolloClient, InMemoryCache } from '@apollo/client';
import { getCookie } from './Cookie.ts';

const currentLanguage = typeof window !== 'undefined' ? localStorage.getItem('i18nextLng') || 'en' : 'en';

export const apolloClient = new ApolloClient({
  uri: import.meta.env.VITE_APP_GRAPHQL_URL,
  cache: new InMemoryCache(),
  devtools: {
    enabled: true,
  },
  defaultContext: {
    headers: {
      authorization: `Bearer ${getCookie(import.meta.env.VITE_APP_ACCESS_TOKEN)}`,
      'Accept-language': currentLanguage,
    },
  },
});
