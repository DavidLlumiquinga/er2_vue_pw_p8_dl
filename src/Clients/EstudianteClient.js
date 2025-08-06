import axios from "axios";
const URL_API="http://localhost:8081/api/universidad/v1/estudiantes"

const guardar=async (body)=>{
    const data=axios.post(`${URL_API}`,body).then(r => r.data);
    return data;
}

const obtenerTodos=async()=>{
        const data=axios.get(`${URL_API}`).then(r => r.data)
        return data;
    }

const obtenerPorCedula=async(id)=>{
        const data=axios.get(`${URL_API}/${id}`).then(r => r.data)
        return data;
}

export const obtenerTodosFachada=async()=>{
    return await obtenerTodos();
}

export const guardarFachada=async(estudiante)=>{
    return await guardar(estudiante);
}

export const obtenerPorCedulaFachada=async(cedula)=>{
    return await obtenerPorCedula(cedula);
}

