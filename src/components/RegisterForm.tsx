import { useState, useCallback, useMemo } from "react";
import Button from "./Button";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Lottie from "react-lottie";
import SuccessLottie from '../../public/assets/lottie/success.json';

const RegisterForm = () => {
    const { apiKey, baseUrl } = useSelector((state: RootState) => state.api);

    const [formData, setFormData] = useState({
        login: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean | null>(null);

    const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!isFormValid()) {
            setError("Por favor, preencha o formulário corretamente.");
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await axios.post(
                `${baseUrl}/account/register`,
                {
                    login: formData.login,
                    email: formData.email,
                    password: formData.password,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "x-api-key": apiKey
                    },
                    withCredentials: true,
                }
            );

            if (response.status === 201) {
                setSuccess(true);
            } else {
                throw new Error(response.data?.error || "Erro ao registrar. Tente novamente.");
            }
        } catch (err) {
            setError(axios.isAxiosError(err) ? err.response?.data?.error || "Falha ao registrar usuário." : "Erro inesperado. Tente novamente.");
        } finally {
            setLoading(false);
        }
    }, [apiKey, baseUrl, formData]);

    const isFormValid = (): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return (
            formData.login.length > 0 &&
            emailRegex.test(formData.email) &&
            formData.password.length >= 6 &&
            formData.confirmPassword.length >= 6 &&
            formData.password === formData.confirmPassword
        );
    };

    const inputFields = useMemo(() => [
        { label: "Login", name: "login", type: "text", placeholder: "Digite o seu login..." },
        { label: "Email", name: "email", type: "text", placeholder: "Digite o seu Email..." },
        { label: "Senha", name: "password", type: "password", placeholder: "Digite sua senha..." },
        { label: "Confirme sua senha", name: "confirmPassword", type: "password", placeholder: "Confirme a senha..." },
    ], []);

    const maxInputLength: Record<string, number> = {
        'login': 10,
        'password': 10,
        'confirmPassword': 10,
        'email': 50
    };

    return (
        <div className="w-full md:w-2/3 lg:w-1/2 xl:w-2/5 bg-secondary rounded-lg border-border border-[1px] p-4 lg:p-8 shadow-2xl transition-transform">
            <form onSubmit={handleSubmit} className={success ? "hidden" : "flex flex-col gap-4"}>
                <span className="flex flex-col gap-4">
                    <p className="text-3xl text-white font-bold tracking-wider">Criar conta</p>
                    <p className="text-gray-500 hidden lg:flex">Preencha o formulário abaixo para cadastrar sua conta.</p>
                </span>

                <hr className="text-border" />

                {inputFields.map(({ label, name, type, placeholder }) => (
                    <div key={name} className="flex flex-col">
                        <p className="text-gray-400">{label}</p>
                        <input
                            name={name}
                            type={type}
                            maxLength={maxInputLength[name]}
                            placeholder={placeholder}
                            value={formData[name as keyof typeof formData]}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent"
                            disabled={loading}
                        />
                        <div className="flex flex-row justify-between items-center">
                            <p className='text-xs text-gray-500 text-end'>
                                {name === 'login' && 'Apenas letras (A-Z, a-z) e números (0-9) são permitidos.'}
                                {(name === 'password' || name === 'confirmPassword') && 'Mínimo 6 caracteres.'}
                            </p>
                            <p className={`text-xs ${formData[name as keyof typeof formData]?.length === maxInputLength[name] ? 'text-green-500' : 'text-gray-500'}`}>
                                {formData[name as keyof typeof formData]?.length ?? 0}/{maxInputLength[name]}
                            </p>
                        </div>
                    </div>
                ))}

                <hr className="text-border" />

                {error && <p className="text-red-500">{error}</p>}
                {success && <p className="text-green-500">Conta criada com sucesso!</p>}

                <Button disabled={loading || !isFormValid}>
                    {loading ? "Registrando..." : "Registrar conta"}
                </Button>
            </form>

            {success && <SuccessResult />}
        </div>
    );
};

export default RegisterForm;

const SuccessResult = () => {
    return (
        <span className="flex flex-col gap-4 items-center">
            <Lottie options={{ animationData: SuccessLottie, loop: false }} style={{ background: "transparent", width: "300px", height: "300px" }} />
            <p className="text-5xl text-green-500 font-bold animate-bounce">Parabéns!</p>
            <p className="text-text hidden lg:flex">Você está a um passo de entrar nessa aventura!</p>
            <p className="text-white">Baixe nosso instalador e comece sua jornada!</p>

            <Button onClick={() => window.open("https://drive.google.com/file/d/1aTFSULuQnLYLu1dfeY3ykWwxwK1vZdwn/view?usp=sharing")}>
                Baixar instalador
            </Button>

            <p className="text-text hidden lg:flex">Acesse nosso Discord!</p>
            <Button onClick={() => window.open("https://discord.gg/V78dMdmx", "_blank", "noopener,noreferrer")}>
                Entrar no Discord
            </Button>
        </span>
    );
};
