/* Same theme auth/index.html used with the Tailwind CDN. Run from the project root. */
module.exports = {
  content: ["./auth/index.html", "./assets/supabase-app.js"],
  theme: { extend: {
    fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','-apple-system','Segoe UI','sans-serif'],
                  mono: ['JetBrains Mono','ui-monospace','SFMono-Regular','Menlo','monospace'] },
    colors: { page:'#0d0f0e', surface:'#131614', raised:'#181d19', line:'#29312b','line-soft':'#202721','line-strong':'#3a443b',
              ink:'#f0f2ec', muted:'#a0aaa0', quiet:'#737e74', accent:'#c6f36a','accent-hover':'#d6ff83','accent-ink':'#17200b',
              danger:'#f87171', success:'#86efac' },
    borderRadius: { btn:'5px' }
  } }
};
