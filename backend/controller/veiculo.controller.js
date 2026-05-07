const Veiculo = require('../models/Veiculo')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    let precoVenda = 0.0

    if(valores.categoria === 'popular'){
        precoVenda = valores.precoFabrica * 1.15
    }else if(valores.categoria === 'sedan'){
        precoVenda = valores.precoFabrica * 1.20
    }else if(valores.categoria === 'luxo'){
        precoVenda = valores.precoFabrica * 1.25
    }
    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        categoria: valores.categoria,
        ano: valores.ano,
        precoFabrica: valores.precoFabrica,
        precoVenda: precoVenda
    }

    try{
        await Veiculo.create(valores2)
        res.status(200).json({message: 'Dados do veículo cadastrados com sucesso!'})
    }catch(err){
        res.status(500).json({message: 'Erro ao cadastrar os veículo'})
        console.error('Erro ao cadastrar os veículo',err)
    }

}

const listar = async (req,res)=>{
    
    try{
        const veiculos = await Veiculo.findAll()
        res.status(200).json(veiculos)
    }catch(err){
        res.status(500).json({message: 'Erro ao listar os veículos'})
        console.error('Erro ao listar os veículos',err)
    }

}
module.exports = { cadastrar, listar }