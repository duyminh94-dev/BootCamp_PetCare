import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import PetOwnerPage from "./components/PetOwnerPage";
import OwnerId from "./components/PetOwner/OwnerId";
import Main from "./components/PetOwner/main";
import AboutTeam from "./components/PetOwner/About";
import Pets from "./components/PetOwner/pets";
import PetsId from "./components/PetOwner/petsId";
import Product from "./components/PetOwner/Product";
import ProductId from "./components/PetOwner/ProductId";
import Emergency from "./components/PetOwner/Emergency";
import EmergencyId from "./components/PetOwner/EmergencyId";
import FeedBack from "./components/PetOwner/FeedBack";
import Contact from "./components/PetOwner/Contact";
import Cookies from "js-cookie";
import VetsPage from "./components/VetPage";
import ProfileVet from "./components/Vets/ProfileVet";
import ListVet from "./components/Vets/ListVet";
import ShelterPage from "./components/ShelterPage";
import MainShelter from "./components/Shelter/mainShelter";
import GalleryShelter from "./components/Shelter/GalleryShelter";
import GalleryShelterId from "./components/Shelter/GalleryShelterId";
import StoryShelter from "./components/Shelter/StoryShelter";
import EventShelter from "./components/Shelter/EventShelter";
import ContactShelter from "./components/Shelter/ContactShelter";

function App() {
    const [userName, setUserName] = useState("");

    useEffect(() => {
        const cookieUser = Cookies.get("userName");
        if (cookieUser) setUserName(cookieUser);
    }, []);

    // Khi setUserName, đồng thời lưu vào cookie
    const handleSetUserName = (name) => {
        setUserName(name);
        Cookies.set("userName", name, { expires: 7 });
    };

  return (
    <>
      <BrowserRouter>
        <Routes>
            {/* nhũng trang có userName */}
             <Route path="/" element={<HomePage setUserName={handleSetUserName}/>} />
             
             <Route path="/owner" element={<PetOwnerPage userName={userName} />} >
                  <Route index element={<Main />} />
                  {/* Our team */}
                  <Route path="/owner/about-team" element={ <AboutTeam />} />
                  <Route path="/owner/about-team/:id" element={<OwnerId />} />
                  {/* Pets */}
                   <Route path="/owner/pets" element={<Pets />} />
                  <Route path="/owner/pets/:id" element={<PetsId />} />
                  {/* Products */}
                  <Route path="/owner/products" element={<Product />} />
                  <Route path="/owner/products/:id" element={<ProductId />} />
                  {/* emergency */}
                  <Route path="/owner/emergency" element={<Emergency />} />
                  <Route path="/owner/emergency/:id" element={<EmergencyId />} />

                  {/* Feedback */}
                  <Route path="/owner/feedback" element={<FeedBack />} />

                  {/* Contact */}

                  <Route path="/owner/contact" element={<Contact />} />
             </Route>
             
              <Route path="/vets" element={<VetsPage userName={userName} />} >
                  <Route index element={<ListVet/>} />
                  <Route path="/vets/:id" element={<ProfileVet/>} />
              </Route>

              <Route path="/shelters" element={<ShelterPage userName={userName}/>}>
                  <Route index element={<MainShelter/>} />
                  <Route path="/shelters/gallery" element={<GalleryShelter/>} />
                  <Route path="/shelters/gallery/:id" element={<GalleryShelterId/>} />
                  <Route path="/shelters/story" element={<StoryShelter/>} />
                  <Route path="/shelters/events" element={<EventShelter/>} />
                  <Route path="/shelters/contact" element={<ContactShelter/>} />
              </Route>

             <Route path="/about" element={<h1>About</h1>} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
