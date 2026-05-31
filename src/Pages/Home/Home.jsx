import { MdArrowDropDown } from "react-icons/md";
import { IoMdArrowDropup } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import { RxExit } from "react-icons/rx";
import { useContext, useEffect, useState } from "react";

import { IoMicOutline } from "react-icons/io5";
import { FiUploadCloud } from "react-icons/fi";
import { GoLink } from "react-icons/go";

import { PiMicrophone } from "react-icons/pi";
import { SlCloudUpload } from "react-icons/sl";
import { LuDownload } from "react-icons/lu";
import { LuCopy } from "react-icons/lu";
import { VscDebugRestart } from "react-icons/vsc";
import { BiLoaderAlt } from "react-icons/bi";
import VoicePlayer from "../../components/VoicePlayer";
import ButtonTools from "../../components/buttonTools";
import { MyContext } from "../../App";
import UploadBox from "../../components/UploadBox";

import { listRequests, transcribeAudioFile, transcribeMediaUrls } from "../../utils/api";


// Redux
import { useDispatch, useSelector } from 'react-redux';
import { 
  selectEnglishText,
  updateEnglishText 
} from "../../store/slices/textsSlice";
//


const Home = () => {

    const [isLanMenuOpen, setIsLanMenuOpen] = useState({isOpen : false, name : 'فارسی'});
    const [isActive, setIsActive] = useState(0);
    const [isUplaodingContentShown, setIsUploadingContentShown] = useState(false);

    const context= useContext(MyContext);

    // Redux
    const dispatch = useDispatch();
    const englishTextFromRedux = useSelector(selectEnglishText);
    //

    const changeLan = () => {
        setIsLanMenuOpen({
            isOpen : !isLanMenuOpen.isOpen,
            name: isLanMenuOpen.name
        });
    }

    const selectLan = (value) => {
        setIsLanMenuOpen({
            isOpen : !isLanMenuOpen.isOpen,
            name: value
        });
    }

    //backend

    const [urlInput, setUrlInput] = useState('');
    const [transcriptionSegments, setTranscriptionSegments] = useState([]);
    const [audioUrl, setAudioUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    // this funtion is for uploading via audio URLS
    const handleTranscribeUrl = async () => {
        if (!urlInput) return;

        setIsUploading(true);
          
        try {
            const result = await transcribeMediaUrls([urlInput]);

            console.log('Transcription started');
            console.log('Full response:', result);

            const transcriptionData = result[0];
            
            const downloadUrl = transcriptionData?.download_url || '';
            const segments = transcriptionData?.segments || [];
            const fullText = segments.map(seg => seg.text).join(' ');
            setTranscriptionSegments(segments);
            setAudioUrl(downloadUrl);
            
            console.log('Transcribed text:', fullText);
            console.log('Segments:', segments);


            setUrlInput('');

            setIsUploadingContentShown(true);
            setIsUploading(false);
        } catch (error) {
            console.error('Transcription failed:', error);
            setIsUploading(false);
            setUrlInput('');
        }
    };

    // this funtion is for uploading via file inputs
    const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        

        if (!file.type.startsWith('audio/')) {
            alert('لطفا یک فایل صوتی انتخاب کنید');
            e.target.value = null;
            return;
        }

        console.log('File selected:', file.name, file.size);

        setIsUploading(true);
    
        try {
            const result = await transcribeAudioFile(file);
             console.log('Transcription started');
            console.log('Full response:', result);

            const transcriptionData = result[0];

            
            const downloadUrl = transcriptionData?.download_url || '';
            const segments = transcriptionData?.segments || [];

            setTranscriptionSegments(segments);
            setAudioUrl(downloadUrl);

            console.log('Segments:', segments);

            e.target.value = null;

            setIsUploading(false);

        } catch (error) {
            console.error('Upload failed:', error);
            alert('خطا در آپلود فایل');
            e.target.value = null;
            setIsUploading(false);
        }
    };


    return (
        <>
        <div className="h-full w-full">
            

            <div className="md:px-[20%] xl:px-[30%] py-8">
                <div className="flex flex-col items-center justify-center h-full">
                    <h1 className="text-[#23C4AC] text-3xl font-semibold py-3">تبدیل گفتار به متن</h1>
                    <p className="px-20 text-justify text-gray-400">
                        آوا با استفاده از هزاران ساعت گفتار با صدای افراد مختلف،
                        زبان فارسی را یاد گرفته است و می‌تواند متن صحبت‌ها را بنویسد.
                    </p>
                </div>
            </div>


            <div className="sm:px-[20px] md:px-[50px] lg:px-[100px] xl:px-[200px] min-[1300px]:px-[350px]">
                <div className="flex items-center justify-start text-gray-400">

                    <div className={`flex items-center justify-center gap-2 cursor-pointer px-4 py-2 
                    ${isActive === 0 && 'bg-[#23C4AC] text-white rounded-t-xl max-[600px]:text-sm'}`} onClick={() => setIsActive(0)}>
                        <span className="text-lg"><IoMicOutline /></span>
                        <div>ضبط صدا</div>
                    </div>

                    <div className={`flex items-center justify-center gap-2 cursor-pointer px-4 py-2
                    ${isActive === 1 && 'bg-[#118AD3] text-white rounded-t-xl max-[600px]:text-sm'}`} onClick={() => setIsActive(1)}>
                        <span className="text-lg"><FiUploadCloud /></span>
                        <div>بارگذاری فایل</div>
                    </div>

                    <div className={`flex items-center justify-center gap-2 cursor-pointer px-4 py-2
                    ${isActive === 2 && 'bg-[#FF366C] text-white rounded-t-xl max-[600px]:text-sm'}`} onClick={() => setIsActive(2)}>
                        <span className="text-lg"><GoLink /></span>
                        <div>لینک</div>
                    </div>

                </div>

                {
                    isActive === 0 &&
                    <div className={`border-2 border-[#23C4AC] h-[400px] rounded-2xl rounded-tr-none relative`}>
                        { isUplaodingContentShown === false ?
                        <div className="flex flex-col items-center justify-center h-full">
                            <span className="text-3xl text-white bg-[#23C4AC] rounded-full w-[52px] h-[52px]
                            flex items-center justify-center mb-2 cursor-pointer">
                                {
                                    isUploading === false ? <PiMicrophone /> :
                                    <BiLoaderAlt className="animate-spin rotate-180 transition-all duration-1000" />
                                }
                            </span>
                            <div className="text-gray-400">برای شروع به صحبت، دکمه را فشار دهید</div>
                            <div className="text-gray-400">متن پیاده شده آن، در اینجا ظاهر شود</div>
                        </div> : 
                        
                        <UploadBox 
                            setIsUploadingContentShown={setIsUploadingContentShown} 
                            isLanMenuOpen={isLanMenuOpen}
                            isNeededButtonTools={true}
                            segments={transcriptionSegments}
                            audioUrl={audioUrl}

                            englishText={englishTextFromRedux}
                            setEnglishText={(text) => dispatch(updateEnglishText(text))}

                            /*englishText={context.englishText}
                            setEnglishText={context.setEnglishText}*/
                        />  
                        }
                    </div>

                    
                }


                {
                    isActive === 1 &&

                            <div className={`border-2 border-[#118AD3] h-[400px] rounded-2xl relative`}>
                                { isUplaodingContentShown === false ?
                                <div className="flex flex-col items-center justify-center h-full">
                                    <input id="audio-file-input" type="file" accept="audio/*" onChange={handleFileSelect}
                                    className="hidden"/>
                                    <span htmlFor="audio-file-input" className="text-3xl text-white bg-[#118AD3] rounded-full 
                                    w-[52px] h-[52px] flex items-center justify-center mb-2 cursor-pointer"
                                    onClick={() => document.getElementById('audio-file-input').click()}>
                                        {
                                            isUploading === false ? <SlCloudUpload /> : 
                                            <BiLoaderAlt className="animate-spin rotate-180 transition-all duration-1000" />
                                        }
                                    </span>
                                    <div className="text-gray-400">برای بارگذاری فایل گفتاری (صوتی/تصویری)، دکمه را فشار دهید</div>
                                    <div className="text-gray-400">متن پیاده شده آن، در اینجا ظاهر می شود</div>
                                </div> :
                            
                                <UploadBox 
                                    setIsUploadingContentShown={setIsUploadingContentShown} 
                                    isLanMenuOpen={isLanMenuOpen}
                                    isNeededButtonTools={true}
                                    segments={transcriptionSegments}
                                    audioUrl={audioUrl}

                                    englishText={englishTextFromRedux}
                                    setEnglishText={(text) => dispatch(updateEnglishText(text))}

                                    /*englishText={context.englishText}
                                    setEnglishText={context.setEnglishText}*/
                                />  
                                }
                            </div>
                }


                {
                    isActive === 2 &&
                    <div className={`border-2 border-[#FF366C] h-[400px] rounded-2xl relative`}>
                        { isUplaodingContentShown === false ?
                        <div className="flex flex-col items-center justify-center h-full">
                            <div className="mb-3 w-[55%] relative">
                                <input className="border-2 border-[#FF366C] rounded-3xl outline-[#FF366C] 
                                p-[6px] px-4 pl-[45px] w-full" type="text" placeholder="example.com/sample.mp3" dir="ltr"
                                value={urlInput} onChange={(e) => setUrlInput(e.target.value)} />
                                <span className={`absolute top-[7.5px] left-3 w-[25px] h-[25px] bg-[#FF366C]
                                flex items-center justify-center rounded-full text-white cursor-pointer 
                                ${urlInput !== '' && 'scale-150'}`}
                                onClick={handleTranscribeUrl}>
                                    {
                                        isUploading === false ?<GoLink /> : 
                                        <BiLoaderAlt className="animate-spin rotate-180 transition-all duration-1000" 
                                    />}
                                </span>
                            </div>
                            <div className="text-gray-400">نشانی اینترنتی فایل حاوی گفتار (صوتی/تصویری) را وارد</div>
                            <div className="text-gray-400">و دکمه را فشار دهید</div>
                        </div> : 
                        
                        <UploadBox 
                            setIsUploadingContentShown={setIsUploadingContentShown} 
                            isLanMenuOpen={isLanMenuOpen}
                            isNeededButtonTools={true}
                            segments={transcriptionSegments}
                            audioUrl={audioUrl}

                            englishText={englishTextFromRedux}
                            setEnglishText={(text) => dispatch(updateEnglishText(text))}

                            /*englishText={context.englishText}
                            setEnglishText={context.setEnglishText}*/
                        />  
                        
                        }
                    </div>
                }

                <div className="flex justify-end gap-4 my-2 z-[999] relative">
                    <div className="text-gray-400 mt-[6px]">زبان گفتار : </div>
                    <div className={`${isLanMenuOpen.isOpen === true ? 'h-[110px]' : 'h-[39px]'} text-[#23C4AC] 
                        border-2 border-[#23C4AC] rounded-2xl cursor-pointer overflow-hidden transition-all duration-300`}>
                            <div className="flex items-center justify-center gap-2 px-4 py-[6px]" onClick={changeLan}>
                                <div>{isLanMenuOpen.name}</div>
                                <span className={`text-xl ${isLanMenuOpen.isOpen === true && 'rotate-180 transition-all duration-1000'}`}>
                                    <MdArrowDropDown />
                                </span>
                            </div>

                            <div className="px-4">
                                <hr className="border-[#23C4AC]" />
                            </div>

                            <div className="flex items-center justify-center gap-2 text-[#23C4AC] px-4 py-[3px] ml-[20px]"
                            onClick={() => selectLan('فارسی')}>
                                <div>فارسی</div>
                            </div>

                            <div className="flex items-center justify-center gap-2 text-[#23C4AC] px-4 py-[3px] ml-[20px]"
                            onClick={() => selectLan('انگلیسی')}>
                                <div>انگلیسی</div>
                            </div>
                        </div>
                </div>


            </div>


        </div>
        </>
    );
}
 
export default Home;