// Public agent-readable markdown, indexed from /llms.txt. See src/lib/agentMarkdown.js.
import { getCollection } from "astro:content";
import { guidesMd, mdResponse } from "../../lib/agentMarkdown.js";

export const GET = async () => mdResponse(guidesMd(await getCollection("guides", ({ data }) => !data.draft)));
