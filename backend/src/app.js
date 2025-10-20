import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/calculadora', (req, res) => {
        const { valor, desconto, parcelas } = req.body;
        const valorFinal = (valor - desconto) / parcelas;
        res.send({ valorFinal });
});

app.listen(3000, () => console.log('API rodando na porta 3000'));