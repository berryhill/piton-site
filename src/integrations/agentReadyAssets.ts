import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import {
  AGENT_SKILLS_INDEX_PATH,
  AGENT_SKILL_PATH,
  buildAgentSkillsBundle,
  estimateMarkdownTokens,
  normalizeSiteBase,
} from '../lib/agentDocs';

export function agentReadyAssets(siteUrl: string): AstroIntegration {
  const base = normalizeSiteBase(siteUrl);

  return {
    name: 'piton-agent-ready-assets',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const pathname = (req.url || '').split('?')[0];
          if (pathname === AGENT_SKILLS_INDEX_PATH) {
            const { indexJson } = buildAgentSkillsBundle(base);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(indexJson);
            return;
          }
          if (pathname === AGENT_SKILL_PATH) {
            const { skillMd } = buildAgentSkillsBundle(base);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
            res.setHeader('x-markdown-tokens', String(estimateMarkdownTokens(skillMd)));
            res.end(skillMd);
            return;
          }
          next();
        });
      },

      'astro:build:done': ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const { skillMd, digest, indexJson } = buildAgentSkillsBundle(base);

        const skillFile = path.join(distDir, AGENT_SKILL_PATH.replace(/^\//, ''));
        const indexFile = path.join(distDir, AGENT_SKILLS_INDEX_PATH.replace(/^\//, ''));

        fs.mkdirSync(path.dirname(skillFile), { recursive: true });
        fs.writeFileSync(skillFile, skillMd, 'utf8');

        fs.mkdirSync(path.dirname(indexFile), { recursive: true });
        fs.writeFileSync(indexFile, indexJson, 'utf8');

        // Generate exact Nginx x-markdown-tokens map outside dist/ for Docker/Nginx builds
        const mdPaths = ['/index.md', '/get-started.md', '/terms.md', AGENT_SKILL_PATH];
        const mapLines = ['map $uri $md_tokens {', '    default "";'];
        for (const relUri of mdPaths) {
          const full = path.join(distDir, relUri.replace(/^\//, ''));
          if (fs.existsSync(full)) {
            const content = fs.readFileSync(full, 'utf8');
            const tokens = estimateMarkdownTokens(content);
            mapLines.push(`    "${relUri}" "${tokens}";`);
          }
        }
        mapLines.push('}', '');

        const generatedDir = path.resolve(process.cwd(), '.generated');
        fs.mkdirSync(generatedDir, { recursive: true });
        fs.writeFileSync(path.join(generatedDir, 'md-tokens.map'), mapLines.join('\n'), 'utf8');

        logger.info(
          `Emitted ${AGENT_SKILLS_INDEX_PATH}, ${AGENT_SKILL_PATH} (${digest.slice(0, 19)}...), and .generated/md-tokens.map`
        );
      },
    },
  };
}
