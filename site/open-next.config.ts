import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serve the pages Next built ahead of time straight from the static files. Without this every visit renders the page
// again (30-70 ms of CPU), which is over the Workers free plan's limit and showed up as random 500 and 503 errors.
// Works because no page revalidates; switch to the KV or R2 cache if one ever does.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
