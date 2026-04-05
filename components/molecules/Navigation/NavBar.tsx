import OrphanageLogo from "../../atoms/nav/OrphanageLogo";
import { ThemeToggle } from "../../atoms/nav/ToggleThemeButton";


const NavBar: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    return (
        <header className="flex justify-between p-2 bg-shaded">
            <a href="/">
                <OrphanageLogo />
            </a>
            <nav className="flex">
                <ThemeToggle />
                {children}
            </nav>
        </header>
    )

}
export default NavBar;