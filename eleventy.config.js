export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/img": "img", "src/js": "js" });
  // Set PATH_PREFIX (for example /lucina/) when the site is served from a subfolder.
  return { pathPrefix: process.env.PATH_PREFIX || "/", dir: { input: "src", output: "_site" } };
}
