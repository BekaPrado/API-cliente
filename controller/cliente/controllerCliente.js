const { compileFunction } = require('vm')
const DAOCliente = require ('../../model/DAO/cliente/cliente')
const message = require ('../../modulo/config')


const postCliente = async (cliente, contentType) => {
    try {
        if (contentType && contentType.includes('application/json')) {
            let dados ={}
            if (cliente.nome == ''                || cliente.nome == undefined            || cliente.nome == null             || cliente.nome.length>100            ||
            cliente.data_nascimento == ''         || cliente.data_nascimento == undefined || cliente.data_nascimento == null  || cliente.data_nascimento.length>10  ||
            cliente.email == ''                   || cliente.email == undefined           || cliente.email == null            || cliente.email.length>60            ||
            cliente.senha == ''                   || cliente.senha == undefined           || cliente.senha == null            || cliente.senha.length>20 ){
                return message.ERROR_REQUIRED_FIELDS;
            }

            let resultado = await DAOCliente.inserirCliente(cliente);
            
            if (resultado) {
                return message.SUCESS_CREATED_ITEM;
            } else {
                return message.ERROR_INTERNAL_SERVER_MODEL;
            }
        } else {
            return message.ERROR_CONTENT_TYPE;
        }
    } catch (error) {
        console.error(error);
        return message.ERROR_INTERNAL_SERVER_CONTROLLER;
    }
};

const putCliente = async (id, cliente, contentType) => {
    try {
        if (contentType && contentType.includes('application/json')) {
            // Validações
            if (!cliente.nome || cliente.nome.length > 100 ||
                !cliente.data_nascimento || cliente.data_nascimento.length > 10 ||
                !cliente.email || cliente.email.length > 60 ||
                !cliente.senha || cliente.senha.length > 20) {
                return message.ERROR_REQUIRED_FIELDS;
            }

            let result = await DAOCliente.mostrarClientePorId(id);

            if (result && Array.isArray(result) && result.length > 0) {
                // Corrigido: adiciona o id ao objeto cliente
                cliente.id = parseInt(id);

                let atualizado = await DAOCliente.atualizarCliente(cliente);
                if (atualizado) {
                    return message.SUCESS_UPDATED_ITEM;
                } else {
                    return message.ERROR_INTERNAL_SERVER_MODEL;
                }
            } else {
                return message.ERROR_NOT_FOUND;
            }
        } else {
            return message.ERROR_CONTENT_TYPE;
        }
    } catch (error) {
        console.error("Erro no putCliente:", error);
        return message.ERROR_INTERNAL_SERVER_CONTROLLER;
    }
};


const deleteCliente = async function (id){
    try {
        if(id == '' || id == undefined || id == null || isNaN(id) || id <= 0){
            return message.ERROR_REQUIRED_FIELDS //400
        }else{

            //função que verifica se ID existe no BD
            let results = await DAOCliente.mostrarClientePorId(parseInt(id))

            if(results != false || typeof(results) == 'object'){
                //se exestir, faremos o delete
                if(results.length > 0){
                    //delete    
                    let result = await DAOCliente.deletarCliente(parseInt(id))

                    if(result){
                        return message.SUCCESS_DELETED_ITEM
                    }else{
                        return message.ERROR_INTERNAL_SERVER_MODEL
                    }
                }else{
                    return message.ERROR_NOT_FOUND
                }
                
            }else{
                return message.ERROR_INTERNAL_SERVER_MODEL
            }
        }
    } catch (error) {
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const getClientes = async function() {
    try {
        let dados = {};
        let resultado = await DAOCliente.listarTodosClientes();
        
        if (resultado) {
            dados.status = true;
            dados.status_code = 200;
            dados.quantidade = resultado.length;
            dados.cliente = resultado;
            
            return dados;
        } else {
            return message.ERROR_NOT_FOUND;
        }
    } catch (error) {
        console.error(error);
        return message.ERROR_INTERNAL_SERVER_CONTROLLER;
    }
};


const selectClienteId = async function(id) {
    try {
        if (!id || isNaN(id) || id <= 0) {
            return message.ERROR_REQUIRED_FIELDS;
        }

        let resultado = await DAOCliente.mostrarClientePorId(id);

        if (resultado && Array.isArray(resultado) && resultado.length > 0) {
            return {
                status: true,
                status_code: 200,
                cliente: resultado[0]   // ✅ só o objeto, não o array
            };
        } else {
            return message.ERROR_NOT_FOUND; // ✅ evita acessar length de false
        }
    } catch (error) {
        console.error("Erro no selectClienteId:", error);
        return message.ERROR_INTERNAL_SERVER_CONTROLLER;
    }
};


module.exports = {
    postCliente,
    putCliente,
    deleteCliente,
    getClientes,
    selectClienteId
}

