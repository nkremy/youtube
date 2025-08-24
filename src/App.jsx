import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {Home} from "./pages/Home/Home"
import Video from './pages/Video/Video'


function App() {
  const [sidebar,setSidebar] = useState(true);

  const router = createBrowserRouter([
    {
      path:"/",
      element:<>
                <Navbar setSidebar={setSidebar} /> 
                <Home sidebar={sidebar} />
            </>
    },{
      path:"/video/:categoryId/:videoId",
      element:<>
              <Navbar setSidebar={setSidebar} /> 
              <Video/>
            </>
    }
  ])



  return (
      <RouterProvider router={router} ></RouterProvider>
    
  )
}

export default App
