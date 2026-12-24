import type { APIRoute } from 'astro';
import { buildTermsMarkdown, estimateMarkdownTokens } from '../lib/agentDocs';

export const GET: APIRoute = ({ site }) => {
  const md = buildTermsMarkdown(site);
  return new Response(md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'x-markdown-tokens': String(estimateMarkdownTokens(md)),
    },
  });
};
