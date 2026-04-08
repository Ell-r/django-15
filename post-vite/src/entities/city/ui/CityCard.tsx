import {memo} from "react";
import type {ICity} from "../../../types/city/ICity.ts";
import "./CityCard.css"
import Button from "../../../shared/ui/Button";
import {useDeleteCityMutation} from "../../../services/cityApi.ts";
import {useNavigate, useLocation} from "react-router-dom";

interface CityCardProps {
    city: ICity;
}

const CityCard = ({ city }: CityCardProps) => {
    const [deleteCity] = useDeleteCityMutation();
    const navigate = useNavigate();
    const location = useLocation();


    console.log(city.image);

    const deleteCityHandler = async (id: number) => {
        try {
            await deleteCity(id).unwrap();
            alert("Місто успішно видалено")
        } catch (error) {
            console.error("Помилка при видаленні країни:", error);
        }
    };

    return (
        <div className = "city-card " style={{
            backgroundImage: `linear-gradient(
            rgba(0,0,0,0.55)
        ), url(${city.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }} >
            <div className="content" onClick={() => {navigate(`/departments/${city.id}`)}}>
                <h3>{city.name}</h3>
                <p>{city.description}</p>
            </div>

            <div className="buttons">
                <Button button={{ children: "Видалити", className: "base-button", onClick: () => deleteCityHandler(city.id) }} />
                <Button button={{ children: "Редагувати", className: "base-button", onClick: () =>
                        navigate(`/cities/${city.id}/edit`, {
                            state: { backgroundLocation: location },
                        })
                }} />
            </div>
        </div>
    );
};

export default memo(CityCard);