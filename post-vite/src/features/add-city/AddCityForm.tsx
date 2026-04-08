import {useState} from "react";
import {useCreateCityMutation} from "../../services/cityApi.ts"
import {useNavigate} from "react-router-dom"
import Button from "../../shared/ui/Button";
import Field from "../../shared/ui/Field";
import type {ICityCreate} from "../../types/city/ICityCreate.ts"
import {memo} from "react"
import type {UploadFile} from "antd";
import ImagesUploader from "../../shared/ui/ImagesUploader";


const AddCityForm = () => {
    const [formValues, setFormValues] = useState<ICityCreate>({
        name: "",
        description: "",
    });


    const [fileList, setFileList] = useState<UploadFile[]>([]);
    const [imageError, setImageError] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormValues({ ...formValues, [e.target.name]: e.target.value });
    };

    const [createCity] = useCreateCityMutation();

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (fileList.length === 0 || !fileList[0]?.originFileObj) {
                setImageError(true);
                return;
            }
            const model : ICityCreate = {
                ...formValues,
                image: fileList[0].originFileObj,
            };

            await createCity(model).unwrap();
            alert("Місто успішно добавлене")
            navigate(-1);
        } catch (err) {
            console.log(err);
        }
    };

    return(
        <>
            <div className="flex justify-center items-center bg-transparent flex-col p-6">
                <h1 className={"text-2xl font-bold mb-6 text-center text-gray-600 dark:text-white"}>Додати місто</h1>

                <form onSubmit={handleSubmit} className="bg-blue-100 dark:bg-slate-900 shadow-lg rounded-xl p-8 w-full max-w-xl
                 border border-gray-200 dark:border-slate-700 w-full">
                    <Field field={{name: "name", placeholder: "Введіть назву", type: "text", label: "Назва", fieldStyle: "mb-5", value: formValues.name, onChange: handleChange}}/>
                    <Field field={{name: "description", placeholder: "Введіть опис", type: "text", label: "Опис", fieldStyle: "mb-5", value: formValues.description, onChange: handleChange}}/>
                    <div className="w-full text-center">
                        <ImagesUploader
                            fileList={fileList}
                            setFileList={setFileList}
                            imageError={imageError}
                            setImageError={setImageError}
                        />
                        {imageError && <p className="text-red-500 text-sm mt-1">Image is required</p>}
                    </div>
                    <Button button = {{children: "Додати", className: "bg-white hover:bg-gray-100 font-bold text-gray-600 w-full py-2 rounded-lg mt-4", type: "submit"}} />
                </form>

            </div>
        </>
    )
}

export default memo(AddCityForm);