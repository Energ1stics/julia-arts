/** Mirrors the basePath from next.config.mjs so plain <img> srcs resolve correctly. */
const basePath = process.env.NEXT_BASE_PATH || '';
export default basePath;
