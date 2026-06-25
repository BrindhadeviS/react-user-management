import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import NavBar from './NavBar';
import AllUsers from './AllUsers';
import NewUser from './NewUser';
import { Toaster } from 'react-hot-toast';

const myRoutes = createBrowserRouter([
  {
    path: '/',
    element: <NavBar />,
    children: [
      {
        index: true,
        element: <AllUsers />
      },
      {
        path: 'allUsers',
        element: <AllUsers />
      },
      {
        path: 'addUser',
        element: <NewUser />
      }
    ]
  }
]);

const App = () => {
  return <>
  <Toaster position='top-right'/>
  <RouterProvider router={myRoutes} />;
  </>
};

export default App;