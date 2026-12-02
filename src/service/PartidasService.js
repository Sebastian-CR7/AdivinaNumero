import { Router } from "express"; 

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

//registrar una nueva partida
PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body ?? {} 

    if (jugador === undefined || jugador === null || typeof jugador ==="") {
        return res.status(400).json({ message: "el jugador es obligatorio" })
    }

    const Id = partidas.length > 0 ? Math.max(...partidas.map(p => p.id)) + 1 : 1

    const numeroSecreto = Math.floor(Math.random() * 10) + 1

    const nuevaPartida = {
        id: Id,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    }

    partidas.push(nuevaPartida)

    res.status(201).json(nuevaPartida)
});

//consultar todas las partidas
PartidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas)
});

//adivinar el numero
PartidasRouter.patch("/:id/adivinar", (req, res) => {
    const id = req.params.id

    const { numero } = req.body ?? {} 

    if (isNaN(parseInt(id))) {
        return res.status(400).json({ message: "el id debe ser un numero" })
    }
    if (numero === undefined || numero === null) {
        return res.status(400).json({ message: "el numero es obligatorio" })
    }
    if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ message: "el numero debe ser un entero entre 1 y 10" })
    }

    const partida = partidas.find(partida => partida.id === parseInt(id));

    if (!partida) {
        return res.status(404).json({ message: "Partida no encontrada" })
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "La partida ya esta finalizada" })
    }

    partida.intentos++

    let mensaje

    if (numero < partida.numeroSecreto) {
        mensaje = "El número secreto es mayor"
    } else if (numero > partida.numeroSecreto) {
        mensaje = "El número secreto es menor"
    } else {
        partida.estado = "FINALIZADA"
        partida.ganado = true
        mensaje = "¡Felicidades, adivinaste el número!"
    }

    res.status(200).json({
        message: mensaje,
        intentos: partida.intentos,
        estado: partida.estado,
        ganado: partida.ganado
    })
})

export default PartidasRouter;
