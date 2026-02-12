import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['ru', 'en'],
  defaultLocale: 'en'
});

export const config = {
  matcher: [
    '/((?!api|admin|graphql|graphql-playground|_next|.*\\..*).*)'
  ]
};
