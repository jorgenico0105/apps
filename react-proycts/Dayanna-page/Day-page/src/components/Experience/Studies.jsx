import React from 'react';

const Studies = () => {
    return (
        <ol className="relative border-s border-oscuro  ">
            <li className="mb-10 ms-6">
                <span className="absolute flex items-center justify-center w-6 h-6 bg-claro rounded-full -start-3 ring-8 ring-medio">
                    {/* SVG de libro */}
                    <svg
                        className="w-2.5 h-2.5 text-oscuro"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-1 18H8V4h8v16z" />
                        <path d="M10 5h4v2h-4zM10 8h4v2h-4zM10 11h4v2h-4zM10 14h4v2h-4z" />
                    </svg>
                </span>
                <h3 className="flex items-center mb-1 text-lg font-bold text-medio">
                    Maestría en Dificultades de Aprendizaje  y
                    Trastornos del lenguaje   {' '}
                </h3>
                <p className="mb-4 text-base text-medio font-semibold">Universitat Oberta de Catalunya</p>
                <time className="block mb-2 text-sm font-normal leading-none text-gray-400">
                    2023 - 2024
                </time>
            </li>
            <li className="mb-10 ms-6">
                <span className="absolute flex items-center justify-center w-6 h-6 bg-claro rounded-full -start-3 ring-8 ring-medio">
                    {/* SVG de libro */}
                    <svg
                        className="w-2.5 h-2.5 text-oscuro"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-1 18H8V4h8v16z" />
                        <path d="M10 5h4v2h-4zM10 8h4v2h-4zM10 11h4v2h-4zM10 14h4v2h-4z" />
                    </svg>
                </span>
                <h3 className="flex items-center mb-1 text-lg font-bold text-medio">
                    Licenciada en Psicología Clínica
                </h3>
                <p className="mb-4 text-base text-medio font-semibold">
                    Universidad Técnica Particular de Loja
                </p>
                <time className="block mb-2 text-sm font-normal leading-none text-gray-400">
                    Enero 2018 - Enero 2022
                </time>
            </li>
        </ol>
    );
};

export default Studies;
