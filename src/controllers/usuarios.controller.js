let usuarios = [
    {

        "nome": "José Silva",
        "telefone": "27 99999999",
        "email": "jose@gmail.com",
        "idade": 23
    },

    {
        "nome": "Miguel Silva",
        "telefone": "27 99992222",
        "email": "miguel@gmail.com",
        "idade": 27
    },
    {
        "nome": "Antonio Castro",
        "telefone": "279999777",
        "email": "antonio@gmail.com",
        "idade": 29

    },
    {

        "nome": "Tiago José",
        "telefone": "279998883",
        "email": "tiago@gmail.com",
        "idade": 21
    },
    {
        "nome": "Mateus Silva",
        "telefone": "27 988887777",
        "email": "mateus@gmail.com",
        "idade": 20

    }
];


const listar = (req, res) => { res.json([]) }

export default { listar }






