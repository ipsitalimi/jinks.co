// Local Node server entry for the JINKS frontend concept.
// No Base44 error reporting or Cloudflare Workers APIs are required.
import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";

export default {
  fetch: createStartHandler(defaultStreamHandler),
};
