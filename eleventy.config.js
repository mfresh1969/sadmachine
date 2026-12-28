// 11ty setup for the Sad Machine static site (WordPress -> 11ty -> Cloudflare Worker).
// Posts are Markdown files in src/posts; pages are src/*.md.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" }); // _redirects, _headers

  eleventyConfig.addFilter("absoluteUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("rfc822", (d) => new Date(d).toUTCString());
  eleventyConfig.addFilter("ukDate", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("words", (s, n) => {
    const w = s.split(" ");
    return w.length > n ? w.slice(0, n).join(" ") + "…" : s;
  });
  eleventyConfig.addFilter("slugify", slugify);
  eleventyConfig.addFilter("limit", (a, n) => a.slice(0, n));

  // Newest first
  const posts = (api) => api.getFilteredByGlob("src/posts/*.md").reverse();
  eleventyConfig.addCollection("posts", posts);
  // One archive page per category (/category/x/) and tag (/tag/x/)
  eleventyConfig.addCollection("archives", (api) => {
    const map = new Map();
    for (const post of posts(api)) {
      for (const [kind, names] of [["category", post.data.categories], ["tag", post.data.topics]]) {
        for (const name of names || []) {
          const url = `/${kind}/${slugify(name)}/`;
          if (!map.has(url)) map.set(url, { url, name, label: kind === "tag" ? "Tag" : "Category", posts: [] });
          map.get(url).posts.push(post);
        }
      }
    }
    return [...map.values()];
  });

  // Players: {% youtube "id" %}, {% spotify "album/id" %}, {% bandcamp "albumId", "Title", "link" %}
  eleventyConfig.addShortcode("youtube", (id) =>
    `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`);
  eleventyConfig.addShortcode("spotify", (path) =>
    `<div class="player"><iframe class="spotify" src="https://open.spotify.com/embed/${path}" title="Spotify player" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`);
  eleventyConfig.addShortcode("bandcamp", (album, title, link, tracklist = false) =>
    `<div class="player"><iframe class="bandcamp" src="https://bandcamp.com/EmbeddedPlayer/album=${album}/size=large/bgcol=ffffff/linkcol=0687f5/${tracklist ? "" : "tracklist=false/"}transparent=true/" title="${esc(title)} on Bandcamp" height="${tracklist ? 654 : 470}" loading="lazy"><a href="${link}">${esc(title)}</a></iframe></div>`);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
