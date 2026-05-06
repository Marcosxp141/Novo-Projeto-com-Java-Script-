let usuarios = [
    {

        "nome": "José Silva",
        "telefone": "27 99999999",
        "email": "jose@gmail.com",
        "senha": ""
    },

    {
        "nome": "Miguel Silva",
        "telefone": "27 99992222",
        "email": "miguel@gmail.com",
        "senha": ""
    },
    {
        "nome": "Antonio Castro",
        "telefone": "279999777",
        "email": "antonio@gmail.com",
        "senha":""

    },
    {

        "nome": "Tiago José",
        "telefone": "279998883",
        "email": "tiago@gmail.com",
        "senha":""
    },
    {
        "nome": "Mateus Silva",
        "telefone": "27 988887777",
        "email": "mateus@gmail.com",
        "senha": ""

    }
];

const listar = (req, res) => { res.json([]) }

const buscarPorId = (req, res) => {
    const id = parseInt(req.params.id)

    if (!usuarios) {
        return res.status(404).json({ erro: "usuario não encontrada" })

    }

    res.json(usuarios)
    {
        export default { listar }
    }
    
    