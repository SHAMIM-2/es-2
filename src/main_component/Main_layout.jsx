import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"


export const Main_layout = () => {
    return(<>
        <Header />
        <main style={{ paddingTop: "20rem" }}> 
            <Outlet />
        </main>
        <Footer />
    </>)
}