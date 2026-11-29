// @ts-check
import node from "@prisma/composer/node";
import { compute } from "@prisma/composer-prisma-cloud";

export default compute({
  name: "node-ws",
  deps: {},
  build: node({ module: import.meta.url, entry: "index.js", dependencies: "external" }),
});
