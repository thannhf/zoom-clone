// const config = {
//   plugins: ["@tailwindcss/postcss"],
// };

const config = {
  plugins: {
    "@tailwindcss/postcss": {
      darkMode: "class",
      theme: {
        extend: {
          colors: {
            "dark-1": "#1C1F2E",
            "dark-2": "#161925",
            "blue-1": "#0E78F9",
            "sky-1": "#C9DDFF", 
            "orange": "#FF742E",
            "purple": "#830EF9",
            "yellow": "#F9A90E",
          },
        },
      },
    },
    autoprefixer: {},
  },
};

export default config;
