import jwt from 'jsonwebtoken';

function generateToken(user){
    const secret = process.env.JWT_SECRET;

    const token = jwt.sign(
        //payload
        {
        userId: user.id,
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

function verify(token){
    const secret = process.env.JWT_SECRET;
    try{
        //checks the signature and expiration automatically
        const decoded = jwt.verify(token, secret)
        return decoded
    }catch(error){
        return null
    }
}

export {
    generateToken,
    verify
}