"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.authorize = authorize;
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        next();
    }
    else {
        res.status(401).json({ error: 'Unauthorized' });
    }
}
function authorize(roles) {
    return (req, res, next) => {
        next();
    };
}
