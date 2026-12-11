// Public agent-readable markdown, indexed from /llms.txt. See src/lib/agentMarkdown.js.
import { faqsMd, mdResponse } from "../../lib/agentMarkdown.js";

export const GET = () => mdResponse(faqsMd());
