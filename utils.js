// Fibonacci series
function getFibonacci(n) {
    if (n === 1) return [0];
    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr.slice(0, n);
}

// Prime numbers
function getPrimes(numbers) {
    return numbers.filter(num => {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    });
}

// HCF
function getHCF(arr) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    return arr.reduce((a, b) => gcd(a, b));
}

// LCM
function getLCM(arr) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const lcm = (a, b) => (a * b) / gcd(a, b);
    return arr.reduce((a, b) => lcm(a, b));
}

module.exports = { getFibonacci, getPrimes, getHCF, getLCM };
