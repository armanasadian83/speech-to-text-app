import { LuDownload } from "react-icons/lu";
import { LuCopy } from "react-icons/lu";
import { VscDebugRestart } from "react-icons/vsc";

// this component is for the left part of the <UploadBox />
// شروع مجدد دکمه
// آیکون کپی
// آیکون دانلود


const ButtonTools = ({setIsUploadingContentShown}) => {

    return (
        <>
        <div className="flex items-center justify-center gap-5 max-[736px]:hidden">
            <span className="text-lg cursor-pointer"><LuDownload /></span>
            <span className="text-lg cursor-pointer"><LuCopy /></span>
            <button className="flex items-center justify-center gap-1 bg-[#118AD3] 
            text-white rounded-2xl px-2 p-1">
                <span><VscDebugRestart /></span>
                <span onClick={() => setIsUploadingContentShown(false)}>شروع دوباره</span>
            </button>
        </div>
        </>
    );
}
 
export default ButtonTools;