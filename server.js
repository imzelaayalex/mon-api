const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/protect/version', (req, res) => {
    res.json({ version: "1.0.0", status: "active", timestamp: Date.now() });
});

app.post('/report', (req, res) => {
    const { type, message, machine_id } = req.body;
    if (!type || !message) return res.status(400).json({ error: "Champs manquants" });
    console.log(`[REPORT] type=${type} | machine=${machine_id} | msg=${message}`);
    res.json({ status: "received", timestamp: Date.now() });
});

app.post('/protect/exe-check', (req, res) => {
    const { file_name, file_hash } = req.body;
    if (!file_hash) return res.status(400).json({ error: "file_hash requis" });
    const blacklist = ["malware123", "virus456"];
    const isSafe = !blacklist.includes(file_hash);
    res.json({ file: file_name, hash: file_hash, safe: isSafe, action: isSafe ? "allow" : "block", timestamp: Date.now() });
});

app.post('/verify', (req, res) => {
    const { token } = req.body;
    if (!token) return res.status(400).json({ error: "Token manquant" });
    const validTokens = ["abc123", "xyz789"];
    const isValid = validTokens.includes(token);
    res.status(isValid ? 200 : 401).json({ status: isValid ? "success" : "unauthorized", authorized: isValid, timestamp: Date.now() });
});

app.listen(PORT, () => console.log(`✅ API lancée sur http://localhost:${PORT}`));