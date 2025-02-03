import { useState, useCallback, useMemo, useEffect } from "react";
import Button from "./Button";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import Lottie from "react-lottie";
import SuccessLottie from '../../public/assets/lottie/success.json'

const RegisterForm = () => {
    const { apiKey, baseUrl } = useSelector((state: RootState) => state.api);
    const [isRegistered, setRegistered] = useState<boolean>(false);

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

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const loginRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9]+$/;

        if (!formData.login || !formData.email || !formData.password || !formData.confirmPassword) {
            setError("Todos os campos são obrigatórios.");
            return;
        }

        if (!loginRegex.test(formData.login)) {
            setError("O login deve conter apenas letras e números, com no máximo 10 caracteres.");
            return;
        }

        if (!emailRegex.test(formData.email)) {
            setError("Por favor, insira um e-mail válido.");
            return;
        }

        if (formData.password.length <= 8) {
            setError("A senha deve ter mais de 8 caracteres.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("As senhas não coincidem.");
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
                setRegistered(true);
                localStorage.setItem('isRegistered', '1');
            } else {
                throw new Error(response.data?.error || "Erro ao registrar. Tente novamente.");
            }
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.error || "Falha ao registrar usuário.");
            } else {
                setError("Erro inesperado. Tente novamente.");
            }
        } finally {
            setLoading(false);
        }
    }, [formData, apiKey, baseUrl]);



    const inputFields = useMemo(() => [
        { label: "Login", name: "login", type: "text", placeholder: "Digite o seu login..." },
        { label: "Email", name: "email", type: "text", placeholder: "Digite o seu Email..." },
        { label: "Senha", name: "password", type: "password", placeholder: "Digite sua senha..." },
        { label: "Confirme a senha", name: "confirmPassword", type: "password", placeholder: "Confirme a senha..." },
    ], []);

    useEffect(() => {
        const registered = localStorage.getItem('isRegistered');
        setRegistered(registered === '1' ? true : false);
    })

    return (
        <div className="w-full md:w-2/3 lg:w-1/2 xl:w-2/5 bg-secondary rounded-lg border-border border-[1px] p-4 lg:p-8 shadow-2xl transition-transform">
            <form onSubmit={handleSubmit} className={success ? "hidden" : "flex flex-col gap-4"}>
                <span className="flex flex-col gap-4">
                    <p className="text-3xl text-white font-bold tracking-wider">Criar conta</p>
                    <p className="text-gray-500 hidden lg:flex">Preencha o formulário abaixo para cadastrar sua conta.</p>
                </span>

                <hr className="text-border" />

                {inputFields.map(({ label, name, type, placeholder }) => (
                    <div key={name} className="flex flex-col gap-3">
                        <p className="text-gray-500">{label}</p>
                        <input
                            name={name}
                            type={type}
                            placeholder={placeholder}
                            value={formData[name as keyof typeof formData]}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent"
                            disabled={loading}
                        />
                    </div>
                ))}

                <hr className="text-border" />

                {error && <p className="text-red-500">{error}</p>}
                {success && <p className="text-green-500">Conta criada com sucesso!</p>}

                <Button disabled={loading}>
                    {loading ? "Registrando..." : "Registrar conta"}
                </Button>
            </form>

            {success || isRegistered && <SuccessResult />}
        </div>
    );
};

export default RegisterForm;

const SuccessResult = () => {
    return (
        <span className="flex flex-col gap-4 items-center">
            <Lottie options={{ animationData: SuccessLottie, loop: false }} style={{ background: "transparent", width: "300px", height: "300px" }} />
            <p className="text-5xl text-green-500 font-bold animate-bounce" >Parabéns!</p>
            <p className="text-text hidden lg:flex">Você está a um passo de entrar nessa aventura!</p>
            <p className="text-white">Baixe nosso instalador e comece sua jornada!</p>

            <Button
                onClick={() => window.open("https://drive.google.com/file/d/1aTFSULuQnLYLu1dfeY3ykWwxwK1vZdwn/view?usp=sharing")}
            >
                Baixar instalador
            </Button>
        </span>
    )
}