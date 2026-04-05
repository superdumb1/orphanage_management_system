import React from 'react'

const NavBtn: React.FC<{ children: string, link: string }> = ({ children, link }) => {
    return (
        <li>
            <button>
                <a href={link}>{children}</a>
            </button>
        </li>
    )
}

export default NavBtn