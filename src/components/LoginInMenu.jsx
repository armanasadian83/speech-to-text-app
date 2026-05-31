import { useEffect, useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { IoMdArrowDropup } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import { RxExit } from "react-icons/rx";

// this component is the dropdown menu used for AUTH:
// Are you a guest or a registered user by the way!?
// مهمان
// خروج

const LoginMenu = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
        <div className="absolute left-12 top-12 max-[500px]:left-3 max-[500px]:top-3">
            <div className={`${isMenuOpen === true ? 'h-[80px]' : 'h-[39px]'} text-[#23C4AC] 
            border-2 border-[#23C4AC] rounded-2xl cursor-pointer overflow-hidden transition-all duration-300`}>
                <div className="flex items-center justify-center gap-2  px-4 py-[6px]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <span><FiUser /></span>
                    <div>مهمان</div>
                    <span className={`text-xl ${isMenuOpen === true && 'rotate-180 transition-all duration-300'}`}>
                        <MdArrowDropDown />
                    </span>
                </div>

                <div className="px-4">
                    <hr className="border-[#23C4AC]" />
                </div>
                
                <div className="flex items-center justify-center gap-2 text-[#23C4AC] px-4 py-[6px] ml-[30px]"
                onClick={() => alert("خروج")}>
                    <span><RxExit /></span>
                    <div>خروج</div>
                </div>
            </div>
        </div>
        </>
    );
}
 
export default LoginMenu;