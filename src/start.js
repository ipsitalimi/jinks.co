import { createStart } from "@tanstack/react-start";

// No server functions, authentication middleware, or backend services are
// needed for the JINKS frontend concept.
export const startInstance = createStart(() => ({}));
