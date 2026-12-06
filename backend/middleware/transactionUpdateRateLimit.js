const { isIP } = require("node:net");
const { ipKeyGenerator } = require("express-rate-limit");

module.exports = {
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    keyGenerator: (req) => {
        const vercelIp = process.env.VERCEL === "1" && req.get("x-vercel-forwarded-for");
        return ipKeyGenerator(vercelIp && isIP(vercelIp) ? vercelIp : req.ip);
    },
};
