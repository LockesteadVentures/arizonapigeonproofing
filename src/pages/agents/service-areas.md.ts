// Public agent-readable markdown, indexed from /llms.txt. See src/lib/agentMarkdown.js.
import { serviceAreasMd, mdResponse } from "../../lib/agentMarkdown.js";

export const GET = () => mdResponse(serviceAreasMd());
