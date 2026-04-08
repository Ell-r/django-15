import "./DepartmentList.css";
import {useGetDepartmentsByCityQuery} from "../../services/departmentApi.ts";
import DepartmentCard from "../../entities/department/ui";
import {useParams} from "react-router-dom";


const DepartmentList = () =>{
    const { id } = useParams();
    const cityId = id ? Number(id) : undefined;
    const { data, isLoading } = useGetDepartmentsByCityQuery(cityId!, {
        skip: !cityId,
    });

    if(isLoading){
        return <div>Loading...</div>;
    }

    return(
        <div className="department-list">
            {data?.map(department => (
                <DepartmentCard key = {department.id} department={department} />
            ))}
        </div>
    )
}

export default DepartmentList;