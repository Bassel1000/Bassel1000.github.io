import type { Plugin } from "vite";
import {
  buildAgentCardJson,
  buildLlmsFullTxt,
  buildPortfolioJson,
} from "./schema";

interface GeneratedAsset {
  fileName: string;
  urlPath: string;
  contentType: string;
  render: () => string;
}

const AGENT_ASSETS: GeneratedAsset[] = [
  {
    fileName: "api/portfolio.json",
    urlPath: "/api/portfolio.json",
    contentType: "application/json; charset=utf-8",
    render: () => JSON.stringify(buildPortfolioJson(), null, 2) + "\n",
  },
  {
    fileName: "llms-full.txt",
    urlPath: "/llms-full.txt",
    contentType: "text/plain; charset=utf-8",
    render: () => buildLlmsFullTxt(),
  },
  {
    fileName: ".well-known/agent-card.json",
    urlPath: "/.well-known/agent-card.json",
    contentType: "application/json; charset=utf-8",
    render: () => JSON.stringify(buildAgentCardJson(), null, 2) + "\n",
  },
  {
    fileName: ".nojekyll",
    urlPath: "/.nojekyll",
    contentType: "text/plain; charset=utf-8",
    render: () => "",
  },
];

export function agentNativePlugin(): Plugin {
  return {
    name: "agent-native-web-generator",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || "").split("?")[0];
        const match = AGENT_ASSETS.find((asset) => asset.urlPath === cleanUrl);
        if (!match) {
          next();
          return;
        }
        res.statusCode = 200;
        res.setHeader("Content-Type", match.contentType);
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.end(match.render());
      });
    },
    generateBundle() {
      for (const asset of AGENT_ASSETS) {
        this.emitFile({
          type: "asset",
          fileName: asset.fileName,
          source: asset.render(),
        });
      }
    },
  };
}
