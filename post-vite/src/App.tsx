import { Routes, Route } from "react-router-dom";
import './App.css'
import HomePage from "./pages/HomePage";
import MainLayout from "./MainLayout";
import AddCityPage from "./pages/AddCityPage";
import {useLocation} from "react-router-dom"
import EditCityForm from "./features/edit-city";
import DepartmentsPage from "./pages/DepartmentsPage";

function App() {

    const location = useLocation();

    const state = location.state as { backgroundLocation?: Location };

  return (
      <>
          <Routes location={state?.backgroundLocation || location}>
              <Route path="/" element={<MainLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="add-city" element={<AddCityPage />} />
                  <Route path="departments/:id" element={<DepartmentsPage />} />
              </Route>
          </Routes>

          {state?.backgroundLocation && (
              <Routes>
                  <Route
                      path="cities/:id/edit"
                      element={<EditCityForm/>}
                  />
              </Routes>
          )}
      </>

)
}

export default App
