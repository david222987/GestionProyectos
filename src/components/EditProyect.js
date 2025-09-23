import React, { useEffect, useState } from 'react';

import { useAuth } from '../context/AuthContext';

import { db } from '../firebase';

import { doc, getDoc, runTransaction, collection, addDoc, serverTimestamp, updateDoc } from 'firebase/firestore';

import { useNavigate, Link, useParams } from 'react-router-dom';



const EditProject = () => {

  //obtener el id del proyecto de los parametros de la url

  const { id } = useParams();

  const { currentUser } = useAuth();

  const navigate = useNavigate();

  

  //Estado de los campos del formulario 

  const [nombreProyecto, setNombreProyecto] = useState('');

  const [descripcionProyecto, setDescripcionProyecto] = useState('');

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  

  //UseEffect para cargar los datos del proyecto

  useEffect(() => {

    const fechProject = async () => {

    if (!currentUser) {

      alert('Debes iniciar sesión para editar un proyecto.');

      setLoading(false);

      return;

    }

    

      try {

        const projectRef = doc(db, 'projects', id);

        const projectDoc = await getDoc(projectRef);

        if (projectDoc.exists()) {

          const projectData = projectDoc.data();

          setNombreProyecto(projectData.nombreProyecto);

          setDescripcionProyecto(projectData.descripcionProyecto);

        } else {

          alert('Proyecto no encontrado.');

        }

      } catch (e) {

        console.error('Error al obtener el proyecto:', e);

        alert('Error al obtener el proyecto. Inténtalo de nuevo.');

      } finally {

        setLoading(false);

      }

    };

    fechProject();

  }, [currentUser, id]);



  //enviar el formulario para actulizar el registro

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const projectRef = doc(db, 'projects', id);

      await updateDoc(projectRef, {

        nombreProyecto,

        descripcionProyecto,

      });

      navigate('/');

      alert('Proyecto actualizado exitosamente.');

    } catch (e) {

      console.error('Error al actualizar el proyecto:', e);

      alert('Error al actualizar el proyecto. Inténtalo de nuevo.');

    } finally {

      setLoading(false);

    }

  };



  if(loading){

    return <div>Cargando proyecto...</div>;  

  }

  if(error){

    return <div>Error al cargar el proyecto {error}</div>;

  }

  

  return (

    <div className="flex items-center justify-center min-h-screen bg-gray-100">

     <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">

      <h2 className="text-2xl font-bold text-center">Editar Proyecto</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

       <div>

        <label className="block text-gray-700">Nombre del Proyecto</label>

        <input

         type="text"

         value={nombreProyecto}

         onChange={(e) => setNombreProyecto(e.target.value)}

         required

         className="w-full px-4 py-2 mt-1 border rounded-md"

        />

       </div>

       <div>

        <label className="block text-gray-700">Descripción</label>

        <textarea

         value={descripcionProyecto}

         onChange={(e) => setDescripcionProyecto(e.target.value)}

         required

         className="w-full px-4 py-2 mt-1 border rounded-md"

         rows="4"

        ></textarea>

       </div>

       <button

        type="submit"

        disabled={loading}

        className="w-full py-2 px-4 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"

       >

        {loading ? 'Creando...' : 'Crear Proyecto'}

       </button>

      </form>

      <p className="text-center text-gray-600">

       <Link to="/" className="text-blue-600 hover:underline">

        Volver al Dashboard

       </Link>

      </p>

     </div>

    </div>

   );

  };

  

  export default EditProject;