import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      theme: {
        extend: {
          animation: {
            float: "float 6s ease-in-out infinite",
            "float-delayed": "float 6s ease-in-out 1.5s infinite",
            "float-slow": "float 8s ease-in-out infinite",
            "float-delayed-slow": "float 8s ease-in-out 2s infinite",
            "pulse-delayed": "pulse 4s ease-in-out 1s infinite",
            "pulse-slow": "pulse 6s ease-in-out 2s infinite",
          },
          keyframes: {
            float: {
              "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
              "50%": { transform: "translateY(-20px) rotate(5deg)" },
            },
          },
          screens: {
            xs: "475px",
          },
          backdropBlur: {
            xs: "2px",
            sm: "4px",
            md: "8px",
            lg: "12px",
            xl: "16px",
          },
        },
      },
    }),
  ],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:4000", // Your backend port
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
