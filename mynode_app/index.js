const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const message = process.env.MESSAGE || "Hello World!";

/* 
    * DICA INTERESSANTE PARA DESENVOLVIMENTO: 
    * criação de rota HEALTH para verificar que os 
    * serviços externos e internos do app estão OK
*/
app.get("/", (req, res) => {
    res.send(message);
});

app.listen(port, () => {
    console.log(`Server is running ON port ${port}`);
})