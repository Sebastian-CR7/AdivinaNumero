import app from "./app.js";
import "dotenv/config"

const PORT =process.env.PORT

app.listen(PORT,() =>{
    console.log("el servidor inicio en el puerto "+PORT)
})


