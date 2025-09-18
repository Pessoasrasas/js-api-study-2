

import {  Router } from "express";
const endpoints = Router();

endpoints.get('/crush',  async  (req,resp)=> {
let registros = await repo.listarCrush();
resp.send(registros);

})

endpoints.get('/crush/:id' , async (req,resp) => {

    let id = Number(req.params.id)
    let registros = await repo.consultarId(id)
    resp.send(registros);
})

endpoints.get('/crush/filtro' , async (req,resp) =>{

    let nome = req.query.nome
    let registros = await repo.filtrarNome(nome)
    resp.send(registros);
} )

endpoints.post('/crush', async (req, resp) => {
  let novosDados = req.body;

  let id = await repo.inserirCrush(novosDados);

  resp.send({
    novoId: id
  })
})




endpoints.put('/crush/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarCrush(id, novosDados);
  resp.send();
})


endpoints.delete('/crush/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.deletarId(id);
  resp.send();
})




export default endpoints;