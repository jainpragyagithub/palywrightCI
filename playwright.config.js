// playwright.config.js
import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    video: "off",
    // Options: 'on', 'off', 'retain-on-failure', 'retry-with-video'
  },
});
