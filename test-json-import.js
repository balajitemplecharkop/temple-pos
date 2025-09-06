// Simple test to verify JSON import works
import sevaData from './client/src/data/pooja-items.json' assert { type: 'json' };

console.log('JSON import test:');
console.log('Total seva items:', sevaData.length);
console.log('First item:', sevaData[0]);
console.log('Sample seva names:', sevaData.slice(0, 3).map(item => item.name));
