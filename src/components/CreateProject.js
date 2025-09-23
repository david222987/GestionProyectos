import React, { useState } from 'react';

import { useAuth } from '../context/AuthContext';

import { db } from '../firebase';

import { doc, runTransaction, collection, addDoc, serverTimestamp } from 'firebase/firestore';

import { useNavigate, Link } from 'react-router-dom';



const CreateProject = () => {

 const { currentUser } = useAuth();

 const [nombreProyecto, setnombreProyecto] = useState('');

 const [DescripcionProyecto, setDescripcionProyecto] = useState('');

 const [loading, setLoading] = useState(false);

 const navigate = useNavigate();



 const handleSubmit = async (e) => {

  e.preventDefault();



  if (!currentUser) {

   alert('Debes iniciar sesión para crear un proyecto.');

   return;

  }



  setLoading(true);



  try {

   // Referencia al documento del contador

   const counterRef = doc(db, 'counters', 'projectsCounter');



   // Ejecutar transacción para asegurar atomicidad

   const newId = await runTransaction(db, async (transaction) => {

    const counterDoc = await transaction.get(counterRef);



    if (!counterDoc.exists()) {

     // Si no existe, crear el documento y empezar desde 1

     transaction.set(counterRef, { currentId: 1 });

     return 1;

    }



    // Incrementar contador

    const currentId = counterDoc.data().currentId || 0;

    const nextId = currentId + 1;



    transaction.update(counterRef, { currentId: nextId });



    return nextId;

   });



   // Ahora creamos el proyecto con el idProyecto auto-incrementado

   await addDoc(collection(db, 'projects'), {

    nombreProyecto,

    DescripcionProyecto,

    Email: currentUser.email,

    idProyecto: newId,

    FechaCreacion: serverTimestamp(),

   });



   navigate('/'); // Redirigir al dashboard



  } catch (e) {

   console.error('Error al crear proyecto con id auto-incrementable: ', e);

   alert('Error al crear el proyecto. Inténtalo de nuevo.');

  } finally {

   setLoading(false);

  }

 };



 if (!currentUser) {

  return (

   <div className="text-center mt-10">

    <p>Debes iniciar sesión para crear un proyecto.</p>

    <Link to="/login" className="text-blue-600 hover:underline">Iniciar Sesión</Link>

   </div>

  );

 }



 return (

  <div className="flex items-center justify-center min-h-screen bg-gray-100">

   <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">

    <h2 className="text-2xl font-bold text-center">Crear Nuevo Proyecto</h2>

    <form onSubmit={handleSubmit} className="space-y-4">

     <div>

      <label className="block text-gray-700">Nombre del Proyecto</label>

      <input

       type="text"

       value={nombreProyecto}

       onChange={(e) => setnombreProyecto(e.target.value)}

       required

       className="w-full px-4 py-2 mt-1 border rounded-md"

      />

     </div>

     <div>

      <label className="block text-gray-700">Descripción</label>

      <textarea

       value={DescripcionProyecto}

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



export default CreateProject;