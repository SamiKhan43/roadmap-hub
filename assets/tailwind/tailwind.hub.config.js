/* Same theme the pages used with the Tailwind CDN (cdn.tailwindcss.com/3.4.17). Run from the project root. */
module.exports = {
  content: [
    "./index.html", "./sql-roadmap/*.html", "./postgres-roadmap/*.html", "./fastapi-roadmap/*.html",
    "./http-roadmap/*.html", "./Auth-roadmap/*.html", "./setup-guides/*.html", "./setup-guides/*.js",
    "./assets/template.html", "./assets/supabase-app.js", "./assets/hub-nav.js"
  ],
  theme: { extend: {
    colors: { slate: { 100:'#f4f4f5',200:'#e4e4e7',300:'#d4d4d8',400:'#a1a1aa',500:'#8a8a93',600:'#303036',700:'#232328',800:'#141417',900:'#0c0c0e',950:'#09090b' } }
  } }
};
