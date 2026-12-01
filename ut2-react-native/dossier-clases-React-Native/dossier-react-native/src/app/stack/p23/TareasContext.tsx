import React, { createContext, useContext, useState } from "react";

//* ------------------- *//
//? Entidad de la Tarea y contexto del tipo de esta Tarea.
export type Tarea = {
    id: number;
    texto: string;
    completada: boolean;
};
type TareasContexto = {
    tareas: Tarea[]; //* Lista de la entidad 'Tarea'

    //* ------------------- *//
    //? ¿Para qué sirve esto?
    //
    //? Le dice a TypeScript que 'setTareas' es exactamente la funcion que salió de 'useState<Tarea[]>([])'
    //? Así se puede usar desde cualquier pantalla. 
    //
    //? Cuando se escribe:
    //? const [tareas, setTareas] = useState<Tarea[]>([]);
    //? React le asigna automaticamente a 'setTareas' ese tipo tan largo.
    //
    //? Dentro del contexto hay que avisar a TypeScript de todo lo que se guarda,
    //? por eso hay que escibirlo a mano y no de manera indirecta con la linea anterior.
    setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>
    //* ------------------- *//
}
const TareasContext = createContext<TareasContexto | null>(null);
//* ------------------- *//

//* ------------------- *//
//? Proveedor que guarda el estado de las tareas para compartirlo entre pantallas
export function TareasProvider({ children }: { children: React.ReactNode }) {
    const [tareas, setTareas] = useState<Tarea[]>([]);
    return (
        <TareasContext.Provider value={{ tareas, setTareas}}>
            {children}
        </TareasContext.Provider>
    )
}

export function useTareas() {
    const valor = useContext(TareasContext);
    if (!valor) throw new Error('Falta el proveedor de tareas');
    return valor;
}