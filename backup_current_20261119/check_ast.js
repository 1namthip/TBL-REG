const fs = require('fs');

const content = fs.readFileSync('frontend/src/components/AdminSchedule.jsx', 'utf8');

// We can use Babel parser from vite/node_modules if present, or write a comprehensive AST check
const { parse } = require('./frontend/node_modules/vite/dist/node/chunks/node.js');

console.log('Testing AST parse...');
