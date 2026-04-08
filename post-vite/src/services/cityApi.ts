import {createApi} from "@reduxjs/toolkit/query/react";
import type {ICity} from "../types/city/ICity.ts";
import {createBaseQuery} from "../utils/createBaseQuery.ts";
import type {ICityCreate} from "../types/city/ICityCreate.ts";
import type {ICityEdit} from "../types/city/ICityEdit.ts";

export const cityApi = createApi({
    reducerPath: 'cityApi',
    baseQuery: createBaseQuery("cities"),
    tagTypes: ["Cities"],
    endpoints: (builder) => ({
        getAllCities: builder.query<ICity[], void>({
            query: () => {
                return{
                    url: "/",
                    method: "GET",
                }
            },
            providesTags: ["Cities"],
        }),

        getCity: builder.query<ICity, number>({
            query: id =>{
                return{
                    url: `/${id}/`,
                    method: "GET"
                }
            },
            providesTags: ["Cities"]
        }),

        deleteCity: builder.mutation<void, number>({
            query: id => ({
                url: `/${id}/`,
                method: "DELETE"
            }),
            invalidatesTags: ["Cities"]
        }),

        createCity: builder.mutation<void, ICityCreate>({
            query: (body) => {
                const formData = new FormData();

                formData.append("name", body.name);
                formData.append("description", body.description);

                if (body.image) {
                    formData.append("image", body.image);
                }

                return {
                    url: "/",
                    method: "POST",
                    body: formData,
                };
            },
            invalidatesTags: ["Cities"]
        }),

        editCity: builder.mutation<ICityEdit, ICityEdit>({
            query: ({ id, ...body }) => {
                const formData = new FormData();

                formData.append("name", body.name);
                formData.append("description", body.description);

                if (body.image) {
                    formData.append("image", body.image);
                }

                return {
                    url: `/${id}/`,
                    method: "PUT",
                    body: formData,
                };
            },
            invalidatesTags: ['Cities']
        }),
    })
});


export const { useGetAllCitiesQuery, useGetCityQuery, useDeleteCityMutation,
    useCreateCityMutation, useEditCityMutation } = cityApi;