/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
        colors:{
            "primary": "#3B81F4",
            "lg-color": "background: linear-gradient(93deg, #615DFF -2.3%, #F11 38.2%);",
            "white": "#fff",
            "text-color": "#636C79",
            "title-color": "#1C232C",
            "link-color": "#2F3641",
            
        },
        
        fontFamily: {
            "inter-bold": ["Inter-Bold", "sans-serif"],
            "inter-medium": ["Inter-Medium", "sans-serif"],
        },  
    },
  },
  plugins: [],
}