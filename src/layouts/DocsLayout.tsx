import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

interface Props{
    children:ReactNode;
}

const DocsLayout=({children}:Props)=>{

return(

<div>

<Navbar/>

<div className="max-w-7xl mx-auto grid grid-cols-[260px_1fr]">

<Sidebar/>

<main className="p-10">
{children}
</main>

</div>

<Footer/>

</div>

)

}

export default DocsLayout;