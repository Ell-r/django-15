import {useGetAllCitiesQuery} from "../../services/cityApi.ts";
import CityCard from "../../entities/city/ui";
import "./CityList.css"

const CityList = () =>{

    const {data, isLoading} = useGetAllCitiesQuery();

    if(isLoading){
        return <div>Loading...</div>;
    }

    return(
        <>
            <div className = "city-list">
                {data?.map(city =>(
                    <CityCard key={city.id} city={city} />
                ))}
            </div>
        </>
    );
};

export default CityList;