import { useState } from "react";
import { Link, replace, useNavigate } from "react-router-dom";
import Brand from "../components/ui/Brand.jsx";
import FormField from "../components/ui/FormField.jsx";
import Button from "../components/ui/Button.jsx";
import Divider from "../components/ui/Divider.jsx";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [nameMessage, setNameMessage] = useState("");
    const [emailMessage, setEmailMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {

        event.preventDefault();

        setIsSubmitting(true);

        try {

            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if(!response.ok) {
                setNameMessage(data.nameMessage);
                setEmailMessage(data.emailMessage);
                setPasswordMessage(data.passwordMessage);
            }

            setIsSubmitting(false);

            if(response.ok) {
                navigate("/dashboard", { replace: true });
            }

        } catch(error) {
            console.error(error.message);
        }
        
    }

    return (
        <form className="
            flex flex-col gap-3
            w-[300px]
        ">
            <Brand />
            <Divider />

            <FormField
                id="name"
                label="Full name"
                inputType="text"
                placeholder="ex: Jonatham Doe"
                value={name}
                setFunction={setName}
                errorMessage={nameMessage}
            />

            <FormField
                id="email"
                label="E-mail"
                inputType="email"
                placeholder="ex: johndoe@email.com"
                value={email}
                setFunction={setEmail}
                errorMessage={emailMessage}
            />

            <FormField
                id="password"
                label="Password"
                inputType="password"
                placeholder="super-secret-password"
                value={password}
                setFunction={setPassword}
                errorMessage={passwordMessage}
            />

            <Button 
                text={isSubmitting ? "Registering..." : "Register"}
                onClick={handleSubmit} 
                disabled={isSubmitting ? true : false}

            />

            <p className="
                text-(--color-text-secondary)
                text-[0.8rem] text-center
            ">
                Already have an account? <br />
                <Link 
                    to="/login"
                    className="
                        text-(--color-primary)
                        underline
                    "
                >
                    Login
                </Link>
            </p>
        </form>
    );
}

export default Register;