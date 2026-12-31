import jwt from 'jsonwebtoken';

function generateToken(user){
    const secret = process.env.JWT_SECRET;

    const token = jwt.sign(
        //payload
        {
        user: user.id,
        role: user.role
        },
        //secret
        secret,
        //expiry
        {
        expiresIn: '1h'
        }
    );
    return token;
}

export {
    generateToken
}