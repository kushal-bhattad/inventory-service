const assert = require('node:assert');
const pkg = require('./package.json');
assert.strictEqual(pkg.dependencies.lodash, '4.17.21');
console.log('inventory-service patched dependency verified');
