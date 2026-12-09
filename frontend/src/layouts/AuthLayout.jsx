import { Outlet } from "react-router-dom";

function AuthLayout() {

    return (
        <div className="
            min-h-screen
            bg-(--color-bg)
            font-sans
            text-(--color-text)
            flex 
            items-center 
            justify-center
        ">
            <main className="
                border-2
                border-(--color-border)
                p-4
                rounded-md
            ">
                <Outlet />
            </main>
        </div>
    );
}

export default AuthLayout;