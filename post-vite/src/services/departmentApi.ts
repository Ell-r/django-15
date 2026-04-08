import {createApi} from "@reduxjs/toolkit/query/react";
import {createBaseQuery} from "../utils/createBaseQuery.ts";
import type {IDepartment} from "../types/department/IDepartment.ts";

export const departmentApi = createApi({
    reducerPath: "departmentApi",
    baseQuery: createBaseQuery("departments"),
    tagTypes: ["Departments"],
    endpoints: (builder) => ({
        getDepartmentsByCity: builder.query<IDepartment[], number>({
            query: (id) => {
                return{
                    url: "/",
                    method: "GET",
                    params: {
                        city_id: id
                    }
                }
            },
            providesTags: ["Departments"],
        })
    })
})


export const {useGetDepartmentsByCityQuery} = departmentApi