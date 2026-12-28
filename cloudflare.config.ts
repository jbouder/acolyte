import { bindings, defineConfig } from 'cf/config';

/**
 * Cloudflare config for the Acolyte Worker.
 * https://developers.cloudflare.com/cf/projects/cloudflare-config/
 *
 * The app is built by vinext (`npm run build`) through the Cloudflare Vite
 * plugin, which reads this file and writes Build Output to .cloudflare/output.
 */
export default defineConfig((ctx) => ({
  worker: {
    name: 'acolyte',
    compatibilityDate: '2026-09-20',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: 'vinext/server/fetch-handler',
    cache: { enabled: true },
    observability: { enabled: true },
    assets: { notFoundHandling: 'none' },
    env: {
      ASSETS: bindings.assets(),
      CF_VERSION_METADATA: bindings.versionMetadata(),
      /**
       * Browser Rendering powers /api/accessibility-check. `remote: true` makes
       * local development talk to a real headless browser in Cloudflare rather
       * than a local stub. Worker Previews do not need the dev setting.
       * https://developers.cloudflare.com/browser-rendering/workers-bindings/
       */
      BROWSER: bindings.browser(ctx.isPreview ? {} : { dev: { remote: true } }),
    },
    /**
     * Custom domains: add `domains` here once a hostname is ready. See
     * DEPLOYMENT.md.
     */
  },
}));
