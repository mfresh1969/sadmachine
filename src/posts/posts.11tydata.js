// Keeps the old WordPress addresses: /year/month/day/slug/
export default {
  layout: "layouts/post.njk",
  eleventyComputed: {
    permalink: (d) => `/${new Date(d.date).toISOString().slice(0, 10).replaceAll("-", "/")}/${d.slug}/`,
    description: (d) => d.excerpt,
  },
};
