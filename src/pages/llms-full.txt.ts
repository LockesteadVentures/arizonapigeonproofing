// Full agent-readable text of the site, indexed from /llms.txt.
// See src/lib/agentMarkdown.js. Same facts as the human pages, no cloaking.
import { getCollection } from "astro:content";
import { llmsFull, mdResponse } from "../lib/agentMarkdown.js";

export const GET = async () =>
  mdResponse(llmsFull(await getCollection("guides", ({ data }) => !data.draft)), "text/plain; charset=utf-8");
