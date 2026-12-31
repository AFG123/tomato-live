import { pool } from "../config/db.js"

async function checkEmailExists(email){
    const result = await pool.query(
        `SELECT 1 
         FROM users
         WHERE LOWER(email) = LOWER($1)
         LIMIT 1`,
         [email]
    )

    return result.rowCount > 0;
}

async function registerUserWithProfile({
    name,
    email, 
    phone,
    hashedPassword,
    role,
    address,
    restaurant_name,
    vehicle_number
}){
    const client = await pool.connect();
    try{
        await client.query('BEGIN');

        //get roleid
        const result = await client.query(
            `SELECT id FROM roles WHERE name = $1`,
            [role]
        );

        const roleId = result.rows[0]?.id;

        if(!roleId){
            throw new Error('Role not found');
        }

        //insert common user info
        const userResult = await client.query(
            `INSERT INTO users
             (name, email, phone, password_hash, role_id)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id`,
             [name, email, phone, hashedPassword, roleId]
        );
        const userId = userResult.rows[0].id;

        //insert role specific data 
        if(role === 'customer'){
            await client.query(
                `INSERT INTO customers(user_id, address)
                VALUES ($1, $2)`,
                [userId, address] //testing rollback
            );
        }else if(role === 'restaurant'){
            await client.query(
                `INSERT INTO restaurants
                (user_id, restaurant_name, address)
                VALUES($1, $2, $3)`,
                [userId, restaurant_name, address]
            );
        }else if(role === 'rider'){
            await client.query(
                `INSERT INTO riders(user_id, vehicle_number)
                VALUES ($1, $2)`,
                [userId, vehicle_number]
            );
        }
        //saving everything
        await client.query('COMMIT');

        return userId;

    }catch(error){
        await client.query('ROLLBACK');
        throw error;
    }finally{
        client.release();
    }
}

async function findUserByEmail(email){
    const result = await pool.query(
        `SELECT 
        u.id,
        u.email,
        u.password_hash,
        r.name AS role
        FROM users u
        JOIN roles r ON u.role_id = r.id
        WHERE u.email = $1`,
        [email]
    );

    return result.rows[0] ?? null;
}


export {
    checkEmailExists,
    registerUserWithProfile,
    findUserByEmail
};