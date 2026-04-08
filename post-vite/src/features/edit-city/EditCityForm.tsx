import {useEffect, useState} from "react";
import {useGetCityQuery} from "../../services/cityApi.ts"
import {useNavigate} from "react-router-dom"
import Button from "../../shared/ui/Button";
import Field from "../../shared/ui/Field";
import {memo} from "react"
import { useParams } from "react-router-dom";
import {useEditCityMutation} from "../../services/cityApi.ts"
import type {ICityEdit} from "../../types/city/ICityEdit.ts";
import type {UploadFile} from "antd";
import ImagesUploader from "../../shared/ui/ImagesUploader"

const EditCityForm = () => {

    const { id } = useParams<{ id: string }>();
    const cityId = Number(id);

    const { data: city, isLoading } = useGetCityQuery(cityId);
    const [editCity] = useEditCityMutation();

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [fileList, setFileList] = useState<UploadFile[]>([]);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (city) {
            setName(city.name);
            setDescription(city.description);

            if (city.image) {
                setFileList([
                    {
                        uid: "-1",
                        name: "current",
                        status: "done",
                        url: city.image,
                    },
                ]);
            }
        }
    }, [city]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const model : ICityEdit = {
                id: cityId,
                name,
                description,
                image: fileList[0].originFileObj
            };
            await editCity(model).unwrap();
            alert("Місто успішно відредаговане")
            navigate(-1);
        } catch (err) {
            console.log(err);
        }
    };

    if(isLoading){
        return <div>Loading...</div>;
    }

    return(
        <>
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl w-full max-w-xl shadow-xl">
                    <div className="flex justify-center items-center bg-transparent flex-col p-6">
                        <h1 className={"text-2xl font-bold mb-6 text-center text-gray-600 dark:text-white"}>Редагування міста</h1>

                        <form onSubmit={handleSubmit} className="bg-blue-100 dark:bg-slate-900 shadow-lg rounded-xl p-8 w-full max-w-xl
                         border border-gray-200 dark:border-slate-700 w-full">
                            <Field field={{placeholder: "Введіть назву", type: "text", label: "Назва", fieldStyle: "mb-5", value: name, onChange: (e) => setName(e.target.value)}}/>
                            <Field field={{placeholder: "Введіть опис", type: "text", label: "Опис", fieldStyle: "mb-5", value: description, onChange: (e) => setDescription(e.target.value)}}/>
                            <div className="w-full text-center">
                                <ImagesUploader
                                    fileList={fileList}
                                    setFileList={setFileList}
                                    imageError={imageError}
                                    setImageError={setImageError}
                                />
                            </div>
                            <Button button = {{children: "Зберегти", className: "bg-white hover:bg-gray-100 font-bold text-gray-600 w-full py-2 rounded-lg mt-4", type: "submit"}} />
                        </form>

                    </div>
                </div>
            </div>
        </>
    )
}

export default memo(EditCityForm);