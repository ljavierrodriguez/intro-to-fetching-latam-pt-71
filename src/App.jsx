import React, { useEffect, useState } from 'react'

const API = 'http://localhost:3001/noticias'

const App = () => {

    const [noticias, setNoticias] = useState([])
    const [form, setForm] = useState({
        titulo: '',
        contenido: ''
    })
    const [editingId, setEditinId] = useState(null)

    // Metodo GET
    const obtenerNoticias = () => {
        fetch(API, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => {
                console.log(response)
                return response.json() // convertir datos en json
            })
            .then((datos) => { // recibimos los datos en formato json
                console.log(datos) // imprimimos los datos en formato json
                setNoticias(datos) // guardamos los datos en el estado de componenente para poder manipularlos
            })
    }

    // Metodo POST
    const crearNoticia = (noticia) => { // { titulo: '', contenido: ''}
        fetch(API, {
            method: 'POST',
            body: JSON.stringify(noticia), // Convertir a Objeto Json
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then((response) => {
            //if(!response.ok) throw Error('Error al intentar crear la noticia')
            if(response.status === 404) throw Error('La pagina que esta intentando acceder no existe')
            return response.json()
        })
        .then((datos) => {
            console.log(datos)
            setNoticias((noticias) => [...noticias, datos])
            setForm({ titulo: '', contenido: ''})
        })
        .catch((error) => console.log(error.message))
    }

    // Metodo PUT
    const actualizarNoticia = (noticia, id) => { // { titulo: '', contenido: ''}
        console.log(noticia)
        console.log(id)
    }

    const eliminarNoticia = (id) => {
        fetch(`${API}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then((response) => {
            console.log(response)
            return response.json()
        })
        .then((datos) => {
            console.log(datos)
            //obtenerNoticias()
            setNoticias((noticias) => noticias.filter((noticia) => noticia.id !== id))
            //setNoticias((noticias) => noticias.filter((noticia) => noticia.id !== datos.id)) // esto solo funciona si la respuesta envia el recurso eliminado

        })
        .catch((error) => console.log(error.message))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if(editingId){
            actualizarNoticia(form, editingId)
        } else {
            crearNoticia(form)
        }
    }

    const handleDelete = (id) => {
        console.log(id)
        eliminarNoticia(id)
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    } 

    const handleEdit = (noticia) => {
        setForm({ titulo: noticia.titulo, contenido: noticia.contenido })
        setEditinId(noticia.id)
    }

    useEffect(() => {
        obtenerNoticias()
    }, [])


    return (
        <div className="container">
            <div className="header">
                <h1>Blog de Noticias</h1>
                <p>CRUD con Fetch en React</p>
            </div>

            <form className='form' onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label>Titulo</label>
                    <input 
                        type="text"
                        name="titulo"
                        value={form.titulo}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className='form-group'>
                    <label>Contenido</label>
                    <textarea 
                        name="contenido"
                        value={form.contenido}
                        onChange={handleChange}
                        rows={4}
                        required
                    />
                </div>
                <button className='btn btn-save'>
                    { editingId ? "Actualizar" : "Guardar" }
                </button>
            </form>

            <div className="news-list">
                {
                    noticias.map((noticia) => (
                        <div key={noticia.id} className='news-card'>
                            <h2>{noticia.titulo}</h2>
                            <p>{noticia.contenido}</p>

                            <div className='actions'>

                                <button className='btn btn-edit' onClick={() => handleEdit(noticia)}>
                                    Editar
                                </button>

                                <button className='btn btn-delete' onClick={() => handleDelete(noticia.id)}>
                                    Eliminar
                                </button>

                            </div>

                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default App