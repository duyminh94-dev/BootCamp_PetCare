import { Outlet } from "react-router-dom";
import HeaderShelter from "./Shelter/Layout/HeaderShelter";
import FooterShelter from "./Shelter/Layout/FooterShelter";


const ShelterPage = ({userName}) => {
    return ( 
        <>
            <HeaderShelter userName={userName}/>

            <Outlet/>

            <FooterShelter/>
        </>
     );
}
 
export default ShelterPage;