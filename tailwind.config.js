/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily:{
        poppins:["Poppins" , "sans-serif"]
      },
      height:{
        "1/10":"20%",
        "9/10":"80%"
      },
      backgroundColor:{
           "app-black":"#121212"  
        }
    },
  },
  plugins: [],
};
