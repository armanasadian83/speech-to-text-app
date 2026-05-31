import { TfiMicrophone } from "react-icons/tfi";
import { PiFolderSimple } from "react-icons/pi";
import { Link } from "react-router-dom";



// this custom icon is created by AI, I couldn't find AVA logo; therefore, take it as an example logo
const CustomBarChartIcon = ({ className, size = 24, color = "currentColor" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="6" y1="12" x2="6" y2="20" />
      <line x1="12" y1="6" x2="12" y2="40" />
      <line x1="18" y1="12" x2="18" y2="20" />
    </svg>
  );
};

const Navbar = () => {
    return (
        <>
        <div className="w-full h-full text-white">

        

            <div className="flex items-center justify-center mt-[30px] cursor-pointer">
                <CustomBarChartIcon size={40} color="white" />
                <span className="text-xl translate-y-[5px]">آوا</span>
            </div>

            <div className="mt-[170px] px-2">

                <Link to="/">
                    <div className="flex items-center justify-center gap-1 w-full cursor-pointer py-2 my-4
                    hover:bg-[#02816E] rounded-xl transition-all duration-200">
                        <span className="text-xl w-[25px] text-center"><TfiMicrophone /></span>                    
                        <span className="w-[70px] text-center">تبدیل گفتار</span>
                    </div>
                </Link>

                <Link to="/archive">
                    <div className="flex items-center justify-center gap-1 w-full cursor-pointer py-2 my-4
                    hover:bg-[#02816E] rounded-xl transition-all duration-200">
                        <span className="text-xl w-[25px] text-center"><PiFolderSimple /></span>
                        <span className="w-[70px] text-center">آرشیو</span>
                    </div>
                </Link>

            </div>

        </div>
        </>
    );
}
 
export default Navbar;