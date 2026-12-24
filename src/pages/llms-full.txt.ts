import type { APIRoute } from 'astro';
import { buildLlmsFullTxt } from '../lib/agentDocs';

export const GET: APIRoute = ({ site }) => {
  return new Response(buildLlmsFullTxt(site), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
