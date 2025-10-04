import { createBrowserRouter,RouterProvider } from "react-router-dom"
import { Main_layout } from "./main_component/Main_layout"
import { Home } from "./sub_compunent/Home"
import { Aboute } from "./sub_compunent/Aboute"
import { Error } from "./error/Error"
import { Products } from "./sub_compunent/Products"
import { Shop } from "./sub_compunent/Shop"
import { Shopcardsub } from "./sub_compunent/Shopcardsub"
import { Blog } from "./sub_compunent/Blog"
import { Contact } from "./sub_compunent/Contact"

export const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Main_layout />,
      errorElement:<Error />,
      children:[
        {
          path:"/",
          // index: true,
          element:<Home />,
          
        },
        {
          path:"/:id",
          element:<Products />
        },
        {
          path:"/aboute",
          element:<Aboute />
        },
        {
          path:"/shop",
          element:<Shop />
        },
        {
          path:"/shop/:id",
          element:<Shopcardsub />
        },
        {
          path:"/blog",
          element:<Blog />
        },
        {
          path:"/contact",
          element:<Contact />
        }
      
      ]
    }
  ])
  return <>
    <RouterProvider router={router}/>
  </>
}