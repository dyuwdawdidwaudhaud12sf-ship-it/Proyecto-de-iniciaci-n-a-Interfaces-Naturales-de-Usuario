import 'regenerator-runtime/runtime';
import Home from './Pages/Home'
import Articulo1 from './Pages/Articulo1'
import Articulo2 from './Pages/Articulo2'
import Articulo3 from './Pages/Articulo3'
import Articulo4 from './Pages/Articulo4'
import ArticuloInternacional from './Pages/ArticuloInternacional'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const Enrutacion = createBrowserRouter([
  {
    path: '/',
    children: [

      {
        index: true,
        element: <Home />
      },
      {
        path: '/Articulo1',
        element: <Articulo1 />
      },
      {
        path: '/Articulo2',
        element: <Articulo2 />
      },
      {
        path: '/Articulo3',
        element: <Articulo3 />
      },
      {
        path: '/Articulo4',
        element: <Articulo4 />
      },
      {
        path: '/ArticuloInternacional',
        element: <ArticuloInternacional />
      }

    ]
  }
])

function App() {
  return (

    <RouterProvider router={Enrutacion} />
  );
}

export default App
