import about_atlas from './about_atlas.js';
import search_knowledge from './search_knowledge.js';
import list_topics from './list_topics.js';
import get_topic from './get_topic.js';
import platform_overview from './platform_overview.js';
import list_products from './list_products.js';
import explain_product from './explain_product.js';
import problems_solved from './problems_solved.js';
import list_resource_types from './list_resource_types.js';
import lifecycle_overview from './lifecycle_overview.js';
import glossary from './glossary.js';
import faq from './faq.js';
import recommend from './recommend.js';
import compare from './compare.js';
import list_diagrams from './list_diagrams.js';
import get_diagram from './get_diagram.js';
import list_doc_pages from './list_doc_pages.js';
import get_doc_page from './get_doc_page.js';
import explain_page from './explain_page.js';
import get_lifecycle_step from './get_lifecycle_step.js';
import get_walkthrough from './get_walkthrough.js';
import troubleshoot from './troubleshoot.js';
import resource_topic from './resource_topic.js';
import resource_diagram from './resource_diagram.js';
import prompt_explain_forgesphere from './prompt_explain_forgesphere.js';
import prompt_explain_mcp_access_to_security_reviewer from './prompt_explain_mcp_access_to_security_reviewer.js';
import prompt_choose_a_resource_type from './prompt_choose_a_resource_type.js';
import prompt_tour_probestack_products from './prompt_tour_probestack_products.js';
import prompt_plan_api_onboarding from './prompt_plan_api_onboarding.js';
import prompt_troubleshoot_lifecycle_step from './prompt_troubleshoot_lifecycle_step.js';
import prompt_review_third_party_mcp_server from './prompt_review_third_party_mcp_server.js';

// Tools, prompts and resources built by your own code, by handler name. A tool handler gets its arguments and
// the call's context; a prompt handler its arguments and a context; a resource handler the URI, the variables
// and a context (see src/kit.ts).
export const customHandlers: Record<string, (...args: any[]) => unknown> = {
  about_atlas,
  search_knowledge,
  list_topics,
  get_topic,
  platform_overview,
  list_products,
  explain_product,
  problems_solved,
  list_resource_types,
  lifecycle_overview,
  glossary,
  faq,
  recommend,
  compare,
  list_diagrams,
  get_diagram,
  list_doc_pages,
  get_doc_page,
  explain_page,
  get_lifecycle_step,
  get_walkthrough,
  troubleshoot,
  resource_topic,
  resource_diagram,
  prompt_explain_forgesphere,
  prompt_explain_mcp_access_to_security_reviewer,
  prompt_choose_a_resource_type,
  prompt_tour_probestack_products,
  prompt_plan_api_onboarding,
  prompt_troubleshoot_lifecycle_step,
  prompt_review_third_party_mcp_server,
};
