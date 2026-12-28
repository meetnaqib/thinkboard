import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import Navbar from './components/Navbar';
import UpdatePage from './pages/UpdatePage';

function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <>
                <Navbar/>
                <HomePage />
              </>,
  },
  {
    path: "/create",
    element: <>
                <Navbar/>
                <CreatePage />
              </>,
  },
  {
    path: "/edit/:id",
    element: <>
                <Navbar/>
                <UpdatePage />
              </>,
  },
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App;
