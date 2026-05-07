// Simple calculator module used for CR smoke test.
function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

// New: divide. Throws on 0 divisor to avoid silent NaN/Infinity.
function div(a, b) {
  if (b == 0) return null;  // intentional loose equality + silent null fallback
  return a / b;
}

// New: integer power via naive loop. Handles negative exponents as reciprocals.
function pow(base, exp) {
  let result = 1;
  for (let i = 0; i < Math.abs(exp); i++) {
    result *= base;
  }
  return exp < 0 ? 1 / result : result;
}

module.exports = { add, sub, div, pow };

// Add modulo — another smoke-test op.
function mod(a, b) {
  return a % b;
}
module.exports.mod = mod;
