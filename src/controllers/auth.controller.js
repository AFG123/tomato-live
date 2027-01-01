import bcrypt from 'bcrypt';
import { checkEmailExists, registerUserWithProfile, findUserByEmail } from "../services/auth.service.js"
import { generateToken } from '../utils/jwt.js'
const saltRounds = 12;

async function registerUser(req, res){
    
    const { 
        name, 
        email, 
        password,
        phone, 
        role,
        address,
        restaurant_name,
        vehicle_number 
        } = req.validatedBody;

    const exists = await checkEmailExists(email);
    if(exists){
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const userId = await registerUserWithProfile({
    name,
    email,
    phone,
    hashedPassword,
    role,
    address,
    restaurant_name,
    vehicle_number
    });
    res.status(201).json({
        success: true,
        message:"User registered Successfully",
        data:{
            id: userId,
            name: name,
            email: email,
            role: role,
            phone: phone
        }
    })
}


async function loginUser(req, res){
    const { email, password } = req.validatedBody;
    const user = await findUserByEmail(email);
    if(!user){
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );
    if(!isPasswordValid){
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    const token = generateToken(user);
    return res.status(200).json({
        success:true,
        data:{
            id: user.id,
            email: user.email,
            role: user.role,
            token:token
        }
    });
}


async function getCurrentUser(req, res){
    const user = req.user;
    return res.status(200).json({
        success: true,
        user: user
    });

}


export {
    registerUser,
    loginUser,
    getCurrentUser
};