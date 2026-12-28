// Serves the static 11ty site (env.ASSETS) and redirects the bare domain to CANONICAL_HOST.
// Other hostnames, such as the workers.dev preview, are left alone.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const canonical = env.CANONICAL_HOST;
    if (canonical && url.hostname !== canonical &&
        url.hostname.replace(/^www\./, "") === canonical.replace(/^www\./, "")) {
      url.hostname = canonical;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
