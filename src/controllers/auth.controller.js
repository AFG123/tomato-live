import bcrypt from 'bcrypt';
import { checkEmailExists, registerUserWithProfile } from "../services/auth.service.js"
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

export {
    registerUser
};