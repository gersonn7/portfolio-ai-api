import express from 'express';
import aboutMeRoutes from './src/routes/aboutme.routes.js'
import cors from 'cors'

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors())
app.use(express.json())

app.use('/api/aboutme', aboutMeRoutes);

app.listen(PORT, ()=> {
    console.log('Servidor iniciado')
})