#!/usr/bin/env node

/**
 * calculator.js
 *
 * Node.js CLI calculator that supports the following operations:
 * - addition (add, +)
 * - subtraction (subtract, -)
 * - multiplication (multiply, *)
 * - division (divide, /)
 * - modulo (mod, %)
 * - exponentiation / power (pow, power, ^, **)
 * - square root (sqrt)
 *
 * Usage examples:
 *   node src/calculator.js add 2 3
 *   node src/calculator.js + 4 5
 *   node src/calculator.js divide 10 2
 *   node src/calculator.js mod 7 3
 *   node src/calculator.js pow 2 8
 *   node src/calculator.js sqrt 9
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

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero');
  }
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot take square root of negative number');
  }
  return Math.sqrt(n);
}

function printHelp() {
  console.log('Usage: node src/calculator.js <operation> <num1> <num2?>');
  console.log('Operations: add (+), subtract (-), multiply (*), divide (/), mod (%), pow/power (^), sqrt');
}

function main(argv) {
  const args = argv.slice(2);

  if (args.length === 0 || args[0] === '-h' || args[0] === '--help') {
    printHelp();
    process.exit(0);
  }

  const op = args[0];

  // sqrt expects a single operand, other operations expect two
  if (op === 'sqrt') {
    if (args.length < 2) {
      console.error('Error: missing argument. Expected: sqrt <num>');
      printHelp();
      process.exit(2);
    }

    const n = Number(args[1]);
    if (Number.isNaN(n)) {
      console.error('Error: operand must be a valid number.');
      process.exit(3);
    }

    try {
      const result = squareRoot(n);
      console.log(result);
      process.exit(0);
    } catch (err) {
      console.error('Error:', err.message);
      process.exit(5);
    }
  }

  // other ops require two operands
  if (args.length < 3) {
    console.error('Error: missing arguments. Expected: <operation> <num1> <num2>');
    printHelp();
    process.exit(2);
  }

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
      case 'mod':
      case '%':
        result = modulo(a, b);
        break;
      case 'pow':
      case 'power':
      case '^':
      case '**':
        result = power(a, b);
        break;
      default:
        console.error(`Error: unknown operation "${op}".`);
        printHelp();
        process.exit(4);
    }

    // Print result to stdout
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
module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
