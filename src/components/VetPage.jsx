import { Outlet } from "react-router-dom";
import HeaderVet from "./Vets/Layout/HeaderVet";
import FooterVet from "./Vets/Layout/FooterVet";
import "../assets/css/MainVet.css";

const VetPage = ({userName}) => {
    return (
        <div className="layout-vet">
           <HeaderVet userName={userName}/>

            <main className="layout-main">
                <Outlet/>
            </main>

           <FooterVet/>
        </div>
     );
}
 
export default VetPage;