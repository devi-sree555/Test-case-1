const fs = require('fs');

function multiplyPolynomials(poly1, poly2) {
    const result = new Array(poly1.length + poly2.length - 1).fill(0);
    for (let i = 0; i < poly1.length; i++) {
        for (let j = 0; j < poly2.length; j++) {
            result[i + j] += poly1[i] * poly2[j];
        }
    }
    return result;
}


const filePath = 'roots.json';
let data;
try {
    const jsonData = fs.readFileSync(filePath, 'utf8');
    data = JSON.parse(jsonData);
} catch (error) {
    console.error("Error reading or parsing the JSON file:", error.message);
    process.exit(1); 
}

const n = parseInt(data.keys.n);
let polynomial = [1]; 
for (let i = 1; i <= n; i++) {
    const rootKey = i.toString();
    const root = data[rootKey];
    
    if (!root) {
        console.error(`Error: Root with key '${rootKey}' is undefined. Check your 'roots.json' file.`);
        process.exit(1);
    }
    
    const base = parseInt(root.base);
    const value = root.value;
    const decimalValue = parseInt(value, base);
    
    const linearFactor = [-decimalValue, 1];
    
    polynomial = multiplyPolynomials(polynomial, linearFactor);
}
console.log("Constant term is:");
console.log(polynomial[0]);