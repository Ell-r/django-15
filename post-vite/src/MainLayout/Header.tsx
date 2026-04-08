import {Link} from "react-router-dom";

function Header() {
    return (
        <header>
            <nav className="bg-blue-100 border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-900">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">

                    <div className="flex items-center">
                        <h1 className="self-center font-semibold whitespace-nowrap p-3 dark:text-white">
                            PyReact
                        </h1>
                    </div>
                    <div className="justify-between items-center w-full sm:flex sm:w-auto ">
                        <ul className="flex flex-col mt-4 font-medium sm:flex-row sm:space-x-8 sm:mt-0">
                            <Link to="/" className="font-semibold hover:text-gray-400 flex items-center font-medium dark:text-white">
                                Міста
                            </Link>
                            <Link to="/add-city" className="font-semibold hover:text-gray-400 flex items-center font-medium dark:text-white">
                                Додати місто
                            </Link>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
