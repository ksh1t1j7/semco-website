module.exports = {
          content: ['./src/home.html','./src/plant.html','./src/*.mjs','./src/*.js','./semco_smart*.html'],
      theme: {
        extend: {
          fontFamily: {
            sans: ['Figtree', 'system-ui', 'sans-serif'],
            mono: ['Figtree', 'system-ui', 'sans-serif'],
          },
          colors: {
            stonebase: '#ffffff',
            paper: '#ffffff',
            ink: '#0f0f0f',
            graphite: '#525252',
            hairline: '#d8d8d8',
            signal: '#222222',
          }
        }
      }
    };
