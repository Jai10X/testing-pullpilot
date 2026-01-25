// security-test.js
// ❌ This file is intentionally vulnerable and should NEVER be used in production

// 1. Hardcoded secret (API key)
const API_KEY = "sk-abc123-super-secret-key";

// 2. SQL Injection vulnerability
function getUserById(userId) {
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  return query;
}

// 3. XSS vulnerability
function renderUserInput(userInput) {
  const element = document.getElementById("output");
  element.innerHTML = userInput;
}

// 4. Weak crypto usage
const crypto = require("crypto");
function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}

// 5. Command injection
const { exec } = require("child_process");
function runCommand(cmd) {
  exec("ls " + cmd, (err, stdout) => {
    if (err) throw err;
    console.log(stdout);
  });
}

// Dummy usage to avoid lint complaints
getUserById("1 OR 1=1");
renderUserInput("<img src=x onerror=alert(1)>");
hashPassword("password123");
runCommand("; rm -rf /");

