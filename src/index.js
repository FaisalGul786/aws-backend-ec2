import express from "express";
import cors from "cors";



const app = express();



app.use(cors(
		{
		origin: ["https://gul-007.netlify.app", "http://localhost:3000"]
	}
));

const PORT = process.env.PORT || 5000;

app.get("/", (req,res) => {
	return res.status(200).json("Node application ...")
})

app.listen(PORT, () => {
	console.log(`Server started at ${PORT}`)
})
