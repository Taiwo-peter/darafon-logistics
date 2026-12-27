import { pageHead, btn, QUOTE } from '../components.mjs';
export default {
  path: '/404.html', noindex: true,
  title: 'Page not found | Darafon Transport & Logistics',
  description: 'This page could not be found.',
  body: pageHead('Page not found', 'The page may have moved when we rebuilt this website. Try one of these instead.', btn('/', 'Go to the Homepage') + btn(QUOTE, 'Request a Quote', 'light') + btn('/contact/', 'Contact', 'light')),
};
