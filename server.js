const express = require('express');
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { z } = require('zod');
const app = express();
const prisma = new PrismaClient();
app.use(express.json());

const SECRET = process.env.JWT_SECRET || 'dev-secret';

// TODO: Implemente:
// POST /auth/registro { email, senha } → 201 (hasheia senha com bcrypt)
// POST /auth/login    { email, senha } → 200 { token } ou 401
// Middleware requireAuth: verifica Bearer JWT
// GET    /notas   (requireAuth) → 200 + notas do usuário logado
// POST   /notas   (requireAuth) → 201 { titulo, conteudo }
// DELETE /notas/:id (requireAuth) → 204 ou 403 se não for do usuário logado

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
