/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { enableTailwind } from "@remotion/tailwind-v4";

/**
 * Studio 3334 · renderer 3336 (evita API resto en :3000 y el choque Studio↔CLI en :3335).
 * @see https://www.remotion.dev/docs/config#setrendererport
 */
Config.setStudioPort(3334);
Config.setRendererPort(3336);
Config.setIPv4(true);

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig(enableTailwind);
