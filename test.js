const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
let passed = 0;
let failed = 0;
const results = [];

function test(name, condition) {
    if (condition) {
        passed++;
        results.push(`PASS: ${name}`);
    } else {
        failed++;
        results.push(`FAIL: ${name}`);
    }
}

// Basic structure tests
test('Has DOCTYPE declaration', html.includes('<!DOCTYPE html>') || html.includes('<!doctype html>'));
test('Has html tag', html.includes('<html'));
test('Has head tag', html.includes('<head'));
test('Has body tag', html.includes('<body'));
test('Has title tag', html.includes('<title'));
test('Has meta viewport for mobile', html.includes('viewport'));

// Feature tests based on common requirements
test('Has text input element', html.includes('<input') && html.includes('text'));
test('Has a button element', html.includes('<button') || html.includes('type="submit"'));
test('Has CSS styling', html.includes('<style') || html.includes('stylesheet'));
test('Has JavaScript functionality', html.includes('<script'));
test('Has localStorage usage', html.includes('localStorage'));
test('Has event listener setup', html.includes('addEventListener'));
test('No inline script errors - proper function definitions', !html.includes('undefined()'));

// UI quality tests
test('Has responsive design', html.includes('max-width') || html.includes('@media'));
test('Has modern font stack', html.includes('font-family'));

console.log('\n=== Test Results ===');
results.forEach(r => console.log(r));
console.log(`\nTotal: ${passed + failed} | Passed: ${passed} | Failed: ${failed}`);

if (failed > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
