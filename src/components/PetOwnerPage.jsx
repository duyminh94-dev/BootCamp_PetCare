import { Outlet } from "react-router-dom";
import Header from "./PetOwner/layout/header";
import Footer from "./PetOwner/layout/footer";
const PetOwnerPage = ({userName}) => {
    return ( 
        <>
           <Header userName={userName}/>
            <Outlet />
            {/* <Footer /> */}
            
            <Footer />
        </>
     );
}
 
export default PetOwnerPage;