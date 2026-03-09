// generate-sitemap.js
const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');

const hostname = 'https://twig.uz';

const routes = [
  '/',
  '/about-us',
  '/about-us/our-team',
  '/about-us/clubs-and-activities',
  '/about-us/charity-and-volunteering',
  '/events',
  '/events/:id', // Replace with actual IDs if you want specific event pages listed
  '/contact-us',
  '/board',
  '/membership'
];

(async () => {
  const sitemap = new SitemapStream({ hostname });

  routes.forEach(route => {
    sitemap.write({
      url: route.replace(':id', ''), // Avoid raw :id placeholders in sitemap
      changefreq: 'weekly',
      priority: 0.8
    });
  });

  sitemap.end();

  const xml = await streamToPromise(sitemap);
  createWriteStream('./public/sitemap.xml').write(xml);

  console.log('✅ Sitemap generated at ./public/sitemap.xml');
})();
