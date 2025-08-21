/***************************************************************************************************************************
 * OBJETIVO: Criar a comunicação com o Banco de Dados para fazer o CRUD de cadastro
 * DATA: 21/08/2025
 * AUTOR: Rebeka Marcelino
 * Versão: 1.1 (corrigido)
 **************************************************************************************************************************/

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Inserir cliente
const inserirCliente = async (dados) => {
    try {
        let sql = `
            INSERT INTO tbl_cliente (
                nome,
                data_nascimento,
                email,
                senha
            ) VALUES (
                '${dados.nome}',
                '${dados.data_nascimento}',
                '${dados.email}',
                '${dados.senha}'
            )
        `;

        let result = await prisma.$executeRawUnsafe(sql);
        return result ? true : false;
    } catch (error) {
        console.log('Erro ao cadastrar Cliente', error);
        return false;
    }
}

// Atualizar cliente
const atualizarCliente = async (dados) => {
    try {
        let sql = `
            UPDATE tbl_cliente SET
                nome = '${dados.nome}',
                data_nascimento = '${dados.data_nascimento}',
                email = '${dados.email}',
                senha = '${dados.senha}'
            WHERE id_cliente = ${dados.id}
        `;
        let result = await prisma.$executeRawUnsafe(sql);
        return result ? true : false;
    } catch (error) {
        console.log('Erro ao atualizar Cliente', error);
        return false;
    }
}

// Deletar cliente
const deletarCliente = async (id) => {
    try {
        let sql = `DELETE FROM tbl_cliente WHERE id_cliente = ${id}`;
        let result = await prisma.$executeRawUnsafe(sql);
        return result ? true : false;
    } catch (error) {
        console.log('Erro ao deletar Cliente', error);
        return false;
    }
}

// Listar todos os clientes
const listarTodosClientes = async () => {
    try {
        let sql = `SELECT * FROM tbl_cliente ORDER BY id_cliente DESC`;
        let result = await prisma.$queryRawUnsafe(sql);

        console.log("DEBUG RESULT LISTAR:", result);

        return result.length > 0 ? result : false;
    } catch (error) {
        console.error("Erro ao listar Clientes:", error);
        return false;
    }
}

// Mostrar cliente por ID
const mostrarClientePorId = async (id) => {
    try {
        let sql = `SELECT * FROM tbl_cliente WHERE id_cliente = ${id}`;
        let result = await prisma.$queryRawUnsafe(sql);

        console.log("DEBUG RESULT ID:", result);

        return result.length > 0 ? result : false;
    } catch (error) {
        console.error("Erro ao buscar Cliente por ID:", error);
        return false;
    }
}

// Buscar último ID
const selectLastId = async function () {
    try {
        let sql = 'SELECT id_cliente FROM tbl_cliente ORDER BY id_cliente DESC LIMIT 1';
        let result = await prisma.$queryRawUnsafe(sql);
        if (result && result.length > 0)
            return result[0].id_cliente;
        else
            return false;
    } catch (error) {
        console.log("Erro ao buscar último ID:", error);
        return false;
    }
}

module.exports = {
    inserirCliente,
    atualizarCliente,
    deletarCliente,
    listarTodosClientes,
    mostrarClientePorId,
    selectLastId
}
