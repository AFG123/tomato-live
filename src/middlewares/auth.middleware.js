import { verify } from '../utils/jwt.js'

function authenticateUser(req, res, next){
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            message: 'Access Denied. No token provided'
        });
    }
    const token = authHeader.split(' ')[1];
    const decoded = verify(token)
    if(!decoded){
        return res.status(401).json({
            message:"Invalid or expired token"
        });
    }
    req.user = decoded;
    next();
}

export {
    authenticateUser
}