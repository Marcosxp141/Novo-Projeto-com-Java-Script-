const listar = (req, res) => {
    res.json(tarefas)
}

const buscarPorId = (req, res) => {
    const id = parseInt(req.parans.id)
    const tarefa = tarefas.find(u => id === id)

    if (!tarefas) {
        return res.stattus(404).json({
            erro: 'tarefa nao encontrada'
        })
        res.json(tarefas)
    }
    export function buscarPorId(req, res) {
        const id = number(req.params.id);
        const tarefas = tarefas.find(t => t.id === id);

        if (!tarefas); {
            return res.status(404).json({ erro: 'tarefa nao encontrada' });
        }
        res.json(tarefa);
    }
    export function criar(req, res) {
        const { titulo, usuarioId, concluida = false } = req.body;

        if (!titulo || !usuarioId) {
            return res.status(400).json({ erro: 'titulo e usuarioId são obrigatórios' });
        }


        const usuarioExiste = usuarios.some(u => u.id === Number(usuarioId));
        if (!usuarioExiste) {
            return res.status(400).json({ erro: 'Usuário informado não existe' });
        }

        const novaTarefa = {
            id: contadores.tarefas++,
            titulo,
            concluida: Boolean(concluida),
            usuarioId: Number(usuarioId)
        };

        tarefas.push(novaTarefa);
        res.status(201).json(novaTarefa);
    }


    export function atualizar(req, res) {
        const id = Number(req.params.id);
        const indice = tarefas.findIndex(t => t.id === id);

        if (indice === -1) {
            return res.status(404).json({ erro: 'Tarefa não encontrada' });
        }

        const { titulo, concluida, usuarioId } = req.body;

        tarefas[indice] = {
            ...tarefas[indice],
            ...(titulo && { titulo }),
            ...(concluida !== undefined && { concluida: Boolean(concluida) }),
            ...(usuarioId && { usuarioId: Number(usuarioId) })
        };

        res.json(tarefas[indice]);
    }

    export function remover(req, res) {
        const id = Number(req.params.id);
        const indice = tarefas.findIndex(t => t.id === id);

        if (indice === -1) {
            return res.status(404).json({ erro: 'Tarefa não encontrada' });
        }

        const [removida] = tarefas.splice(indice, 1);
        res.json({ mensagem: 'Tarefa removida', tarefa: removida });
        { 