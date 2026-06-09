#!/usr/bin/env node

/**
 * calculator.js
 *
 * Node.js CLI calculator that supports the following operations:
 * - addition (add, +)
 * - subtraction (subtract, -)
 * - multiplication (multiply, *)
 * - division (divide, /)
 *
 * Usage examples:
 *   node src/calculator.js add 2 3
 *   node src/calculator.js + 4 5
 *   node src/calculator.js divide 10 2
 *
 * The script validates numeric input and returns a non-zero exit code on error.
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

function printHelp() {
  console.log('Usage: node src/calculator.js <operation> <num1> <num2>');
  console.log('Operations: add (+), subtract (-), multiply (*), divide (/)');
}

function main(argv) {
  const args = argv.slice(2);

  if (args.length === 0 || args[0] === '-h' || args[0] === '--help') {
    printHelp();
    process.exit(0);
  }

  if (args.length < 3) {
    console.error('Error: missing arguments. Expected: <operation> <num1> <num2>');
    printHelp();
    process.exit(2);
  }

  const op = args[0];
  const a = Number(args[1]);
  const b = Number(args[2]);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Error: both operands must be valid numbers.');
    process.exit(3);
  }

  try {
    let result;
    switch (op) {
      case 'add':
      case '+':
        result = add(a, b);
        break;
      case 'subtract':
      case '-':
        result = subtract(a, b);
        break;
      case 'multiply':
      case 'x':
      case 'X':
      case '*':
        result = multiply(a, b);
        break;
      case 'divide':
      case '/':
        result = divide(a, b);
        break;
      default:
        console.error(`Error: unknown operation "${op}".`);
        printHelp();
        process.exit(4);
    }

    // Print result to stdout
    // Use toPrecision if the result is a repeating decimal? Keep raw value for simplicity.
    console.log(result);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(5);
  }
}

if (require.main === module) {
  main(process.argv);
}

// Export functions for reuse and testing
module.exports = { add, subtract, multiply, divide };
