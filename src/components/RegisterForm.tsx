import { useState, useCallback, useMemo } from "react";

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        login: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Enviando: ", formData);
    }, [formData]);

    const inputFields = useMemo(() => [
        { label: "Login", name: "login", type: "text", placeholder: "Digite o seu login..." },
        { label: "Email", name: "email", type: "text", placeholder: "Digite o seu Email..." },
        { label: "Senha", name: "password", type: "password", placeholder: "Digite sua senha..." },
        { label: "Confirme a senha", name: "confirmPassword", type: "password", placeholder: "Confirme a senha..." },
    ], []);

    return (
        <form onSubmit={handleSubmit} className="w-full hover:scale-105 transition-transform md:w-2/3 lg:w-1/2 xl:w-2/5 flex flex-col justify-evenly gap-4 bg-secondary rounded-lg border-border border-[1px] p-4 lg:p-8 shadow-2xl z-10">
            <span className="flex flex-col gap-4">
                <p className="text-3xl text-white font-bold tracking-wider">Registro</p>
                <p className="text-gray-500 hidden lg:flex">Preencha o formulário abaixo para cadastrar sua conta.</p>
            </span>

            <hr className="text-border" />

            {inputFields.map(({ label, name, type, placeholder }) => (
                <div key={name} className="flex flex-col items-start justify-center gap-1 md:gap-3">
                    <p className="text-gray-500">{label}</p>
                    <input
                        name={name}
                        type={type}
                        placeholder={placeholder}
                        value={formData[name as keyof typeof formData]}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent"
                    />
                </div>
            ))}

            <hr className="text-border" />

            <button
                type="submit"
                className="px-6 py-1 rounded-md bg-accent hover:animate-pulse transition-colors cursor-pointer">
                Cadastrar conta
            </button>
        </form>
    );
};


export default RegisterForm;