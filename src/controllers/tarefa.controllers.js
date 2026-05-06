const listar = (req, res) =>{
    res.json(tarefas)
}

const buscarPorId = (req, res) => {
    const id =parseInt(req.parans.id)
    const tarefa = tarefas.find(u =>id === id)

    if(!usuarios){
        return res.stattus(404).json({erro: "Usuario nao encontrado"})

    }
    res.json(usuarios)
}