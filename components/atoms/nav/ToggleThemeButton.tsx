"use client";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export const ThemeToggle = () => {
    const [isLight, setIsLight] = useState(false);

    // Toggle logic
    const toggleTheme = () => {
        const root = document.documentElement;
        if (isLight) {
            root.classList.remove("light");
            setIsLight(false);
        } else {
            root.classList.add("light");
            setIsLight(true);
        }
    };
    const containerClass = `border relative h-[24px] w-[48px] rounded-full transition-colors duration-1000 ease-in-out ${isLight ? "bg-yellow-100 border-yellow-200" : "bg-gray-700 border-gray-600"
        }`;
    const moonDivClass = `
    absolute top-0 right-0 
        w-[24px] h-[24px] p-[2px] 
        transition-all duration-400 ease-in-out
         ${isLight
            ?
            "-translate-x-[36px] scale-0 -rotate-280 opacity-0" :    // end position (Left):
            "-translate-x-0 scale-100 rotate-0 opacity-100" // start position (Right)
        } 
          border-white rounded-full
        `;

    const sunDivClass = `
        absolute top-0 left-0 
        w-[24px] h-[24px] p-[2px] 
        transition-all duration-400 ease-in-out
         ${isLight
            ? "translate-x-0 scale-100 rotate-0 opacity-100" // End position (Right)
            : "translate-x-[36px] scale-0 -rotate-180 opacity-0"      // Start position (Left)
        } 
          rounded-full
        `;

    return (
        <button
            onClick={toggleTheme}
            className="btn-glow flex items-center gap-2 overflow-hidden"
        >
            <div className={containerClass}>
                {/* Sun Icon (Visible in Light Mode) */}
                <div
                    className={sunDivClass}>

                    <Sun
                        width={"18px"} height={"18px"} color="#b0a204"
                    />
                </div>

                {/* Moon Icon (Visible in Dark Mode) */}
                <div className={moonDivClass}>

                    <Moon
                        width={"18px"} height={"18px"} color="#ffffff"


                    />
                </div>
            </div>

            <span className="relative">

                {/* Fancy Stars/Sparkles (Only showing in Dark Mode) */}
                {!isLight && (
                    <Sparkles
                        className="absolute -top-2 -right-4 h-3 w-3 text-yellow-200 animate-pulse"
                    />
                )}
            </span>
        </button>
    );
};
export default ThemeToggle