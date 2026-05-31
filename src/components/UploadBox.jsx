import { useContext, useState } from "react";
import ButtonTools from "./buttonTools";
import VoicePlayer from "./VoicePlayer";

import { BsTextRight } from "react-icons/bs";
import { RxClock } from "react-icons/rx";
import { MyContext } from "../App";
import { transcribeMediaUrls } from "../utils/api";


// redux
import { useDispatch, useSelector } from 'react-redux';
import { 
    selectEnglishVoiceItems, 
    selectEnglishText,
    updateEnglishText 
} from "../store/slices/textsSlice";
//


const UploadBox = ({setIsUploadingContentShown, isLanMenuOpen, segments, audioUrl,
    isNeededButtonTools, farsiText, setFarsiText, englishText, setEnglishText}) => {

    const [isTabActive, setIsTabActive] = useState(0);
    const [activeVoice, setActiveVoice] = useState(0);

    // redux
    const dispatch = useDispatch();
    const englishVoiceItemsFromRedux = useSelector(selectEnglishVoiceItems);
    const englishTextFromRedux = useSelector(selectEnglishText);

    const handleEnglishTextChange = (e) => {
        setEnglishText(e.target.value);
        dispatch(updateEnglishText(e.target.value));
    };

    //

    const context = useContext(MyContext);

    const selectActiveVoice = (index) => {
        setActiveVoice(index);
    }



    //backend

    const getMinutesSeconds = (duration) => {
        if (!duration) return '00:00';
        const parts = duration.split(':');
        const minutes = parseInt(parts[1]) || 0;
        const seconds = Math.floor(parseFloat(parts[2]) || 0);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    
    const [combinedText, setCombinedText] = useState(segments?.map(segment => segment.text).join(' ') || '');

    return (
        <>
        <div className="h-full"> 

            <div className="flex items-center justify-between p-4">

                <div className="flex items-center justify-center">
                    <div className="relative p-1">
                        <div className={` ${isTabActive === 0 ? 'text-black' : 'text-gray-600'} flex items-center 
                        justify-center gap-1 px-3 cursor-pointer`} onClick={() => setIsTabActive(0)} >
                            <BsTextRight />
                            <span>متن ساده</span>
                        </div>
                        {isTabActive === 0 && <hr className='absolute -bottom-[18px] left-0 right-0 border-black border-t-2' />}
                    </div>

                    <div className="relative p-1">
                        <div className={`${isTabActive === 1 ? 'text-black' : 'text-gray-600'} flex items-center 
                        justify-center gap-1 px-3 cursor-pointer`} onClick={() => setIsTabActive(1)} >
                            <RxClock />
                            <span>متن زمان بندی شده</span>
                        </div>
                        {isTabActive === 1 && <hr className='absolute -bottom-[18px] left-0 right-0 border-black border-t-2'/>}
                    </div>

                </div>

                { isNeededButtonTools &&
                    <ButtonTools setIsUploadingContentShown={setIsUploadingContentShown}  />
                }

            </div>

            <div className="mx-4 border-gray-100"><hr /></div>

                {
                    isTabActive === 0 &&
                    <div className="p-5 h-full z-[99]">

                        {
                            isLanMenuOpen?.name === 'فارسی' ?
                            <textarea className="p-2 pl-10 m-1 w-full h-[60%] outline-none border-none 
                            text-gray-600 resize-none custom-scrollbar" dir="rtl"
                            value={combinedText} onChange={(e) => setCombinedText(e.target.value)}
                            /> : 
                            <textarea className="p-2 pr-10 m-1 w-full h-[60%] outline-none border-none 
                            text-gray-600 resize-none custom-scrollbar" dir="ltr"
                            value={englishTextFromRedux} onChange={handleEnglishTextChange}
                            />
                        }

                    </div>
                }

                {
                    isTabActive === 1 &&
                    <div className="p-5 h-full">

                        <div className="h-[80%] overflow-scroll pl-5 pb-10 voiceList">
                            {
                                isLanMenuOpen?.name === 'فارسی' ?
                                segments?.map((item, index) => {
                                    return(
                                        <div className={`h-[50px] ${index % 2 === 0 ? 'bg-[#F2F2F2]' : 'bg-white'} 
                                        rounded-3xl my-1 cursor-pointer`} key={index} onClick={() => selectActiveVoice(index)}>
                                            <div className={`h-full flex items-center gap-4 justify-start pr-10 
                                            ${activeVoice === index ? 'text-[#118AD3]' : 'text-gray-500'} englishText`}>
                                                <span>{getMinutesSeconds(item?.start)}</span>
                                                <span>{getMinutesSeconds(item?.end)}</span>
                                                <div>{item?.text}</div>
                                            </div>
                                        </div>
                                    )
                                }) : 
                                englishVoiceItemsFromRedux?.map((item, index) => {
                                    return(
                                        <div className={`h-[50px] ${index % 2 === 0 ? 'bg-[#F2F2F2]' : 'bg-white'} 
                                        rounded-3xl my-1 cursor-pointer`} key={index} onClick={() => selectActiveVoice(index)}>
                                            <div className={`h-full flex items-center gap-4 justify-start pr-10 
                                            ${activeVoice === index ? 'text-[#118AD3]' : 'text-gray-500'} englishText`}>
                                                <span>{item?.time1}</span>
                                                <span>{item?.time2}</span>
                                                <div>{item?.text}</div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>


                    </div>
                }


                <div className="w-full absolute bottom-5 left-0 py-2 bg-white z-[99]">
                    <div className="flex items-center justify-center">
                        <VoicePlayer audioSrc={audioUrl} />
                    </div>
                </div>
        </div>    
        </>
    );
}
 
export default UploadBox;