import { Router } from "express"; //para crear un conjunto de servicios

const PartidasRouter = Router();

//lista que simula ser la base de datos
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
    //informacion que viene en el body
    const { jugador } = req.body ?? {} //extraer la propiedad jugador del cuerpo de la peticion

    if (jugador === undefined || jugador === null || typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ message: "el jugador es obligatorio" })
    }

    //generar un id (el ultimo id registrado + 1)
    const id = partidas.length > 0 ? Math.max(...partidas.map(p => p.id)) + 1 : 1

    //generar un numero secreto aleatorio entre 1 y 10
    const numeroSecreto = Math.floor(Math.random() * 10) + 1

    const nuevaPartida = {
        id: id,
        jugador: jugador.trim(),
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    }

    partidas.push(nuevaPartida)

    res.status(201).json(nuevaPartida)
});

//2.- consultar todas las partidas
PartidasRouter.get("/", (req, res) => {
    //configurar las respuestas de nuestro servicio
    res.status(200).json(partidas)
});

//3.- adivinar el numero
PartidasRouter.patch("/:id/adivinar", (req, res) => {
    //infomacion que viene en la ruta
    const id = req.params.id // extraer un dato llamado id, que viene en la url

    //informacion que viene en el body
    const { numero } = req.body ?? {} //extraer la propiedad numero del cuerpo de la peticion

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

    //no permitir jugar en partidas finalizadas
    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "La partida ya esta finalizada" })
    }

    //incrementar el contador de intentos
    partida.intentos++

    let mensaje

    if (numero < partida.numeroSecreto) {
        mensaje = "El número secreto es mayor"
    } else if (numero > partida.numeroSecreto) {
        mensaje = "El número secreto es menor"
    } else {
        //acerto, se finaliza la partida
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

//para ocupar en otros archivos
export default PartidasRouter;
