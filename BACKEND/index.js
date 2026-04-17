import 'dotenv/config';
import express from 'express';
import cors from 'cors';


const app = express();
app.use(cors(
    {
        origin:process.env.FRONTEND_URL,
    }
));
app.use(express.json()); 

const user = {
  email: "deshmukhpratik8500@gmail.com",
  password: "123456",
  id:'65'
};



app.get('/first_Page/Homepage', (req, res) => {
    res.json({ message: 'Hello from the Homepage!' });
});
app.get('/first_Page/Loginpage/greeting', (req, res) => {
    res.json({ message: 'Hello from the Loginpage!' });
});




app.post('/first_Page/Loginpage', (req, res) => {
                const { email, password } = req.body;

                console.log("Received:", email, password);


                if (!email || !password) {
                    return res.json({ message: "Please fill all fields ⚠️" });
                }

                
                if (email === user.email && password === user.password) {
                    return res.send({ message: "Login successful ✅" , id:user.id});
                } else {
                    return res.send({ message: "Invalid email or password ❌" });
                }
});



app.post('/first_Page/final',(req, res)=>{
    const { id } = req.body;
    if(id === user.id){
        res.json({message:"you are currently on final page",email:user.email, password:user.password})
    }
    
})

    const port = process.env.PORT || 3000;
 
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});