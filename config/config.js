//importar el modulo dotenv
require('dotenv').config();
const { Pool } = require('pg');

//configuracion de la conexion
const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
  allowExitOnIdle: true,
});

module.exports = pool;
//configuracion del puerto
module.exports.port = process.env.PORT || 3000;