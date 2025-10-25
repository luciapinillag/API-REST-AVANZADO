const format = require('pg-format');
const pool = require('../config/config');

// Obtener todos los medicamentos
const obtenerMedicamentos = async ({limit = 10}) =>{
    const consulta = 'SELECT * FROM medicamentos LIMIT $1';
    const {rows : medicamentos} = await pool.query(consulta, [limit]);
    
    
    
    return medicamentos;        
}

//obtener medicamentos ordenados 
const obtenerMedicamentosOrdenados = async (limit = 10, order_by ="id_ASC") =>{
    const [campo, direccion] = order_by.split("_");

    //utilizar el format 
    const query = format("SELECT * FROM medicamentos ORDER BY %I %s LIMIT %L", campo, direccion, limit);
    const {rows : medicamentos} = await pool.query(query);

    return medicamentos;
}

// obtener todos los medicamentos paginados 
const obtenerMedicamentosPaginados = async (limit = 10, pages = 1) =>{
    // calcula cuanto hay que saltar
    const offset = (pages - 1) * limit;
    const consulta = format ("SELECT * FROM medicamentos LIMIT %S", limit, offset);
    const {rows : medicamentos} = await pool.query(consulta);

    return medicamentos;
}

//obtener medicamentos por filtro (stock, precio)
const obtenerMedicamentosPorFiltro = async (precio_max, stock_min) =>{
    //almacenar los filtros
    let filtros = [];
    //agregar los filtros si existen de precio maximo
    if(precio_max) filtros.push(`precio <= ${precio_max}`);
    //agregar los filtros si existen de stock minimo
    if(stock_min) filtros.push(`stock >= ${stock_min}`);
    // construir la consulta en funcion de los filtros base de datos
    const consulta = "SELECT * FROM medicamentos";
    // si hay filtros agregarlos a la consulta
    if(filtros.length > 0){
            // unir los filtros con AND
        consulta += ' WHERE ' + filtros.join(' AND ');
    }
    // ejecutar la consulta
    const {rows : medicamentos} = await pool.query(consulta);
// devolver los medicamentos filtrados
    return medicamentos;
}

module.exports = {
    obtenerMedicamentos,
    obtenerMedicamentosOrdenados,
    obtenerMedicamentosPaginados,
    obtenerMedicamentosPorFiltro
}