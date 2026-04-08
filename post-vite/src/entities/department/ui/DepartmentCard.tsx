import {memo} from "react";
import "./DepartmentCard.css";
import type {IDepartment} from "../../../types/department/IDepartment.ts";

interface DepartmentCardProps {
    department: IDepartment;
}

const DepartmentCard = ({department}: DepartmentCardProps) =>{
    return(
        <div className="department-card">
            <div className="content">
                <div className = "flex flex-row gap-4">
                    <h4>{department.name}</h4>
                    <p> - </p>
                    <p>{department.user_name}</p>
                </div>
                <p className={"mt-5"}>{department.description}</p>
            </div>
        </div>
    )
}

export default memo(DepartmentCard);