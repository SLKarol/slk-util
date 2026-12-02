import fs from "node:fs";
import path from "node:path";
import type { ForgeConfig } from "@electron-forge/shared-types";
import { MakerSquirrel } from "@electron-forge/maker-squirrel";
import { MakerZIP } from "@electron-forge/maker-zip";
import { MakerDeb } from "@electron-forge/maker-deb";
import { MakerRpm } from "@electron-forge/maker-rpm";
import { VitePlugin } from "@electron-forge/plugin-vite";
import { FusesPlugin } from "@electron-forge/plugin-fuses";
import { FuseV1Options, FuseVersion } from "@electron/fuses";
import { AutoUnpackNativesPlugin } from "@electron-forge/plugin-auto-unpack-natives";

const config: ForgeConfig = {
  packagerConfig: {
    asar: true,
    extraResource: ["./src/resources"],
    icon: "./assets/icon", // Путь к иконке без расширения
  },
  rebuildConfig: {},
  hooks: {
    packageAfterCopy: async (_config, buildPath) => {
      const modules = ["better-sqlite3", "bindings", "file-uri-to-path"];
      const sourceNodeModules = path.resolve(process.cwd(), "node_modules");
      const destNodeModules = path.join(buildPath, "node_modules");

      for (const mod of modules) {
        const src = path.join(sourceNodeModules, mod);
        const dest = path.join(destNodeModules, mod);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true });
        }
      }
    },
  },
  makers: [
    new MakerSquirrel({
      name: "SlkUtils", // Имя для ярлыка и реестра Windows
      setupExe: "SlkUtilsSetup.exe",
      setupIcon: path.resolve(__dirname, "assets", "icon.ico"),
    }),
    new MakerZIP({}, ["darwin"]),
    new MakerRpm({
      options: {
        icon: path.resolve(__dirname, "assets", "icon.png"),
      },
    }),
    new MakerDeb({
      options: {
        icon: path.resolve(__dirname, "assets", "icon.png"),
      },
    }),
  ],
  plugins: [
    new AutoUnpackNativesPlugin({}),
    new VitePlugin({
      build: [
        {
          entry: "src/main.ts",
          config: "vite.main.config.ts",
          target: "main",
        },
        {
          entry: "src/preload.ts",
          config: "vite.preload.config.ts",
          target: "preload",
        },
      ],
      renderer: [
        {
          name: "main_window",
          config: "vite.renderer.config.ts",
        },
      ],
    }),
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
