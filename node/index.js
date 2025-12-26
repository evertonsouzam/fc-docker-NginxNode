const express = require('express');
const app = express();
const connection = require('./connection');

const PORT = 3000;

// Configuração para criar a tabela assim que conectar
connection.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no MySQL:', err);
        return;
    }
    console.log('Conectado ao MySQL!');
    const sqlCreate = `CREATE TABLE IF NOT EXISTS people (id INT NOT NULL AUTO_INCREMENT, name VARCHAR(50), PRIMARY KEY (id))`;
    connection.query(sqlCreate, (err) => {
        if (err) console.error('Erro ao criar tabela:', err);
        else console.log('Tabela people verificada/criada!');
    });
});

app.get('/', (req, res) => {
    const sqlInsert = `INSERT INTO people(name) VALUES('Everton')`;
    connection.query(sqlInsert, (err) => {
        if (err) console.error('Erro no insert:', err);
    });

    const sqlSelect = `SELECT name FROM people`;
    connection.query(sqlSelect, (error, results) => {
        if (error) return res.send('<h1>Erro ao buscar dados</h1>');

        let namesList = '<ul>';
        if (results) {
            for (let row of results) {
                namesList += `<li>${row.name}</li>`;
            }
        }
        namesList += '</ul>';
        res.send(`<h1>Full Cycle Rocks!</h1> ${namesList}`);
    });
});

app.listen(PORT, () => {
    console.log('Rodando na porta ' + PORT);
});