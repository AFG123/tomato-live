import 'dotenv/config';
import app from './app.js';
import { pool} from './config/db.js';

const PORT = process.env.PORT || 3000;
const result = await pool.query('SELECT NOW()')
console.log(result.rows[0])
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});