import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: []
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx'
      }
    }
  },
  resolve: {
    extensions: ['.js', '.jsx', '.json', '.ts', '.tsx']
  },
  server: {
    https: {
      key: fs.readFileSync(path.resolve(__dirname, '../backend/ssl/key.pem')),
      cert: fs.readFileSync(path.resolve(__dirname, '../backend/ssl/cert.pem'))
    },
    proxy: {
      "/api": {
        target: "https://localhost:5050",
        changeOrigin: true,
        secure: false
      },
    },
  },
});