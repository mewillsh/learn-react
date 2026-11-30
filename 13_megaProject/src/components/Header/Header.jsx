import { useNavigate, Link } from "react-router-dom";
import { Container, Logo, LogOutBtn } from "../index"
import { useSelector } from "react-redux";

function Header() {
    let isActive = useSelector((state) => state.auth.status)
    let navigate = useNavigate()
    let navContent = [
        {
            name: "Home",
            slug: "/",
            active: isActive
        },
        {
            name: "All Post",
            slug: "/all-post",
            active: isActive
        },
        {
            name: "Add Post",
            slug: "/add-post",
            active: isActive
        },
        {
            name: "Login",
            slug: "/login",
            active: !isActive
        },
        {
            name: "Singup",
            slug: "/sign-up",
            active: !isActive
        }
    ]
    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <Container>
                <div className="flex items-center justify-between py-4">

                    <Link to="/">
                        <Logo />
                    </Link>

                    <ul className="flex items-center gap-6">
                        {navContent.map(
                            (item) =>
                                item.active && (
                                    <li key={item.slug}>
                                        <button onClick={() => navigate(item.slug)} className="
                    text-gray-700
                    font-medium
                    transition-all
                    duration-200
                    hover:text-blue-600 cursor-pointer
                  " >
                                            {item.name}
                                        </button>

                                    </li>
                                )
                        )}
                    </ul>

                    {isActive && <LogOutBtn />}
                </div>
            </Container>
        </header>
    )
}
export default Header;