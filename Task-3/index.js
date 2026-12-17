
const http = require("http");

const EMAIL_PATH = "/jakariahosen1000_gmail_com";

// GCD Function
function gcd(a, b) {
    while (b !== 0n) {
        const temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

// LCM Function
function calculateLCM(x, y) {
    // Check valid natural numbers
    if (!/^[0-9]+$/.test(x) || !/^[0-9]+$/.test(y)) {
        return "NaN";
    }

    const a = BigInt(x);
    const b = BigInt(y);

    if (a <= 0n || b <= 0n) {
        return "NaN";
    }

    const result = (a / gcd(a, b)) * b;

    return result.toString();
}

// Create HTTP Server
const server = http.createServer((req, res) => {

    const url = new URL(req.url, "http://localhost");

    // Plain text response
    res.setHeader("Content-Type", "text/plain; charset=utf-8");

    // Check HTTP GET and URL path
    if (req.method !== "GET" || url.pathname !== EMAIL_PATH) {
        res.statusCode = 404;
        return res.end("Not Found");
    }

    // Get query parameters
    const x = url.searchParams.get("x");
    const y = url.searchParams.get("y");

    if (x === null || y === null) {
        return res.end("NaN");
    }

    // Calculate LCM
    const answer = calculateLCM(x, y);

    // Send result
    res.end(answer);
});

// Start Server
const PORT = process.env.PORT || 4000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
