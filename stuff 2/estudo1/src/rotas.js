import express from 'express'
import cursoController from './controller/cursoController.js'
import loginController from './controller/loginController.js'
import carroController from './controller/carroController.js'
import appleController from './controller/appleController.js'
import crushController from './controller/crushController.js'
import alunoController from './controller/alunoController.js'

export function adicionarRotas(api) {
  api.use(cursoController);
  api.use(loginController);
  api.use(carroController);
  api.use(appleController);
  api.use(crushController);
  api.use(alunoController);
  api.use('/public/storage', express.static('public/storage'))
}


