// scripts/generate-env.js
const fs = require('fs');
const env = {
  API_URL: process.env.API_URL || "http://127.0.0.1:8000"
};
const out = `window.__ENV = ${JSON.stringify(env)};`;
fs.writeFileSync('env.js', out);
console.log('Wrote env.js with', env);