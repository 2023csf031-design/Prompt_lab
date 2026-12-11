# Chashman Aslam · NSCT Prompt Lab

1. Put this folder on GitHub, then import it in vercel.com (no build step).
2. Project Settings > Environment Variables:
   - OPENROUTER_API_KEY  (your key)
   - OPENROUTER_MODEL    (best model id from openrouter.ai/models)
3. Optional shared leaderboard: Vercel > Storage > add Upstash Redis to the project, redeploy.
4. Share the Vercel link with friends.

Local test: `npm i -g vercel && vercel dev` (with a .env copied from .env.example).
