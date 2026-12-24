/** next-sitemap.config.js */
module.exports = {
  siteUrl: 'http://localhost:8083',
  generateRobotsTxt: false,
  sitemapSize: 7000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin/*'],
  alternateRefs: [
    { href: 'http://localhost:8083/ar/', hreflang: 'ar' },
    { href: 'http://localhost:8083/en/', hreflang: 'en' },
  ],
};
