const express = require('express');
const router = express.Router();
const obtenerMedicamentos = require('../controllers/medicamentosControllers').obtenerMedicamentos;
const obtenerMedicamentosOrdenados = require('../controllers/medicamentosControllers').obtenerMedicamentosOrdenados;
const obtenerMedicamentosPaginados = require('../controllers/medicamentosControllers').obtenerMedicamentosPaginados;
const obtenerMedicamentosPorFiltro = require('../controllers/medicamentosControllers').obtenerMedicamentosPorFiltro;

//ruta para obetener todos los medicamentos por limite
router.get('/medicamentos', async (req, res) => {
    try {
        const medicamentos = await obtenerMedicamentos(req.query);
        res.json(medicamentos);
    } catch (error) {
        res.status(500).json({ error: error.message, message:  'Error al obtener los medicamentos' });
    }
});

//ruta para obtener medicamentos ordenados
router.get('/medicamentos/ordenados', async (req, res) => {
    try {
        const medicamentos = await obtenerMedicamentosOrdenados(req.query);
        res.json(medicamentos);
    } catch (error) {
        res.status(500).json({ error: error.message, message:  'Error al obtener los medicamentos ordenados' });
    }
});

//ruta para obtener medicamentos paginados
router.get('/medicamentos/paginados', async (req, res) => {
    try {   
        const medicamentos = await obtenerMedicamentosPaginados(req.query);
        res.json(medicamentos);
    } catch (error) {
        res.status(500).json({ error: error.message, message:  'Error al obtener los medicamentos paginados' });
    }
});

//ruta para obtener medicamentos por filtro (stock, precio)
router.get('/medicamentos/filtro', async (req, res) => {
    try {
        const medicamentos = await obtenerMedicamentosPorFiltro(req.query);
        res.json(medicamentos);
    } catch (error) {
        res.status(500).json({ error: error.message, message:  'Error al obtener los medicamentos por filtro' });
    }
});

module.exports = router;