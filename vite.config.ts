import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localApiPlugin(): Plugin {
  return {
    name: 'kisan-local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
      }
      if (env.VITE_GEMINI_API_KEY && !process.env.VITE_GEMINI_API_KEY) {
        process.env.VITE_GEMINI_API_KEY = env.VITE_GEMINI_API_KEY;
      }
      if (env.GOOGLE_CLOUD_TTS_KEY && !process.env.GOOGLE_CLOUD_TTS_KEY) {
        process.env.GOOGLE_CLOUD_TTS_KEY = env.GOOGLE_CLOUD_TTS_KEY;
      }

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });

        req.on('end', async () => {
          const mockReq = {
            method: req.method,
            url: req.url,
            body: rawBody ? JSON.parse(rawBody) : {}
          };

          const mockRes = {
            statusCode: 200,
            status(code: number) {
              this.statusCode = code;
              return this;
            },
            json(payload: unknown) {
              res.statusCode = this.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            }
          };

          try {
            if (req.url === '/api/voice-assistant') {
              // @ts-expect-error ESM serverless route without .d.ts
              const mod = await import('./api/voice-assistant.js');
              await mod.default(mockReq, mockRes);
              return;
            }
            if (req.url === '/api/disease-detect') {
              // @ts-expect-error ESM serverless route without .d.ts
              const mod = await import('./api/disease-detect.js');
              await mod.default(mockReq, mockRes);
              return;
            }
            if (req.url?.startsWith('/api/tts')) {
              // @ts-expect-error ESM serverless route without .d.ts
              const mod = await import('./api/tts.js');
              await mod.default(mockReq, mockRes);
              return;
            }
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'API route not found' }));
          } catch (err: unknown) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Local API error' }));
          }
        });
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
})
