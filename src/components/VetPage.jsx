import { Outlet } from "react-router-dom";
import HeaderVet from "./Vets/Layout/HeaderVet";
import FooterVet from "./Vets/Layout/FooterVet";
import "../assets/css/vets.css";

const VetPage = ({userName}) => {
    return ( 
        <>
           <HeaderVet userName={userName}/>

            <main className="layout-main">
                <Outlet/>
            </main>

           <FooterVet/>
        </>
     );
}
 
export default VetPage;