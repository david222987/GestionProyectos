import React, { useState, useEffect } from 'react';

import { useAuth } from '../context/AuthContext';

import { db } from '../firebase';

import { collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';

import { useNavigate, Link } from 'react-router-dom';



const Dashboard = () => {

 // Obtiene el usuario actual y la función de cierre de sesión del contexto de autenticación.

 const { currentUser, logout } = useAuth();

 const [projects, setProjects] = useState([]);

 const [loading, setLoading] = useState(true);

 const navigate = useNavigate();



 useEffect(() => {

  // Si no hay un usuario actual, no se cargan los proyectos.

  if (!currentUser) {
   setLoading(false);
   return;
  }



  // Se crea una consulta a la colección 'projects' de Firestore para obtener los proyectos del usuario actual.

  const projectsQuery = query(

   collection(db, 'projects'),

   where('Email', '==', currentUser.email) // Se filtran los proyectos por el email del usuario.

  );



  // Se suscribe a los cambios en la consulta de proyectos.

  const unsubscribe = onSnapshot(projectsQuery, (snapshot) => {

   // Se mapean los documentos de la instantánea a un array de proyectos.

   const projectsData = snapshot.docs.map((doc) => ({

    id: doc.id, // Se guarda el ID del documento para futuras operaciones (editar, eliminar).

    ...doc.data(),

   }));

   setProjects(projectsData); // Se actualiza el estado de los proyectos.

   setLoading(false);

  });



  // Se desuscribe de los cambios cuando el componente se desmonta.

  return () => unsubscribe();

 }, [currentUser]); // El efecto se ejecuta cada vez que el usuario actual cambia.



 // Función para eliminar un proyecto.

 const handleDeleteProject = async (projectId) => {

  if (window.confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {

   try {

    // Se obtiene la referencia al documento del proyecto en Firestore.

    const projectRef = doc(db, 'projects', projectId);

    await deleteDoc(projectRef); // Se elimina el documento.

    alert('Proyecto eliminado exitosamente.');

   } catch (e) {

    console.error('Error al eliminar el proyecto:', e);

   }

  }

 };



 // Función para cerrar la sesión del usuario.

 const handleLogout = async () => {

  try {

   await logout();

   navigate('/login'); // Redirige al usuario a la página de inicio de sesión.

  } catch (e) {

   console.error('Error al cerrar sesión:', e);

  }

 };



 // Muestra un mensaje de carga mientras se obtienen los proyectos.

 if (loading) {

  return <div className="text-center mt-10">Cargando proyectos...</div>;

 }



 return (

  <div className="container mx-auto p-4">

   <div className="flex justify-between items-center mb-6">

    <h1 className="text-3xl font-bold">Mis Proyectos</h1>

    <div className="flex items-center space-x-4">

     <Link

      to="/create-project"

      className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700"

     >

      Crear Nuevo Proyecto

     </Link>

     <button

      onClick={handleLogout}

      className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"

     >

      Cerrar Sesión

     </button>

    </div>

   </div>

   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

    {projects.length > 0 ? (

     projects.map((project) => (

      <div key={project.id} className="p-6 bg-white rounded shadow-lg">

       <h2 className="text-xl font-semibold">{project.nombreProyecto}</h2>

       {/* DescripcionProyecto */}

       <p className="mt-2 text-gray-600">{project.DescripcionProyecto}</p>

       <div className="flex mt-4 space-x-2">

        <button

         onClick={() => navigate(`/edit-project/${project.id}`)}

         className="px-3 py-1 text-sm text-white bg-blue-500 rounded hover:bg-blue-600"

        >

         Editar

        </button>

        <button

         onClick={() => handleDeleteProject(project.id)} // Se pasa el ID del documento para eliminar.

         className="px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"

        >

         Eliminar

        </button>

       </div>

      </div>

     ))

    ) : (

     <p className="col-span-full text-center text-gray-500">

      No tienes proyectos. ¡Crea uno para empezar!

     </p>

    )}

   </div>

  </div>

 );

};



export default Dashboard;