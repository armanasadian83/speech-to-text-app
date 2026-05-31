import { useContext, useEffect, useState } from "react";
import { GoLink } from "react-icons/go";
import { PiMicrophone } from "react-icons/pi";
import { SlCloudUpload } from "react-icons/sl";

import { MdOutlineFileDownload } from "react-icons/md";
import { FaRegFileWord } from "react-icons/fa";
import { LuCopy } from "react-icons/lu";
import { BsTrash } from "react-icons/bs";
import { duration } from "@mui/material";


import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import FirstPageIcon from '@mui/icons-material/FirstPage';

import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

import { BsTextRight } from "react-icons/bs";
import { RxClock } from "react-icons/rx";
import { MyContext } from "../../App";
import VoicePlayer from "../../components/VoicePlayer";
import UploadBox from "../../components/UploadBox";
import { deleteRequest, listRequests } from "../../utils/api";


// redux
import { useDispatch, useSelector } from 'react-redux';
import { 
    selectFarsiText, 
    selectEnglishText,
    selectFarsiVoiceItems,
    selectEnglishVoiceItems,
    updateFarsiText,
    updateEnglishText,
    updateFarsiVoiceItems,
    updateEnglishVoiceItems
} from "../../store/slices/textsSlice";

const Archive = () => {

    const context = useContext(MyContext);

    // redux
    const dispatch = useDispatch();
    const farsiTextFromRedux = useSelector(selectFarsiText);
    const englishTextFromRedux = useSelector(selectEnglishText);
    const farsiVoiceItemsFromRedux = useSelector(selectFarsiVoiceItems);
    const englishVoiceItemsFromRedux = useSelector(selectEnglishVoiceItems);
    //

    /*const data = [
        {id: 1, via: 'link', fileName: 'https://irsv.upmusics.com/Downloads/Musics/Sirvan%20K...', 
        date: '1400-08-21', type: 'mp3.', duration: '4:29', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 2, via: 'upload', fileName: 'khaterate To', 
        date: '1400-08-20', type: 'mp4.', duration: '2:45', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 3, via: 'mic', fileName: 'پادکست رادیو راه - فصل دوم -قسمت ششم- راه سروش', 
        date: '1400-08-06', type: 'wav.', duration: '1:28:18', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 4, via: 'link', fileName: 'https://irsv.upmusics.com/Downloads/Musics/Sirvan%20K...', 
        date: '1400-08-21', type: 'mp3.', duration: '4:29', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 5, via: 'upload', fileName: 'khaterate To', 
        date: '1400-08-20', type: 'mp4.', duration: '2:45', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 6, via: 'mic', fileName: 'پادکست رادیو راه - فصل دوم -قسمت ششم- راه سروش', 
        date: '1400-08-06', type: 'wav.', duration: '1:28:18', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 7, via: 'upload', fileName: 'khaterate To', 
        date: '1400-08-20', type: 'mp4.', duration: '2:45', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"},
        {id: 8, via: 'mic', fileName: 'پادکست رادیو راه - فصل دوم -قسمت ششم- راه سروش', 
        date: '1400-08-06', type: 'wav.', duration: '1:28:18', text: " .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم] .[عشقی اگر] .[می کنی فرد] .تو آدم میره .خوب تو خوب تو دارم .آرزو که [دیگه رو] .خوب [تو] .[قبل] تو میشه [می گفتم] .با [خود] .خوب تو [رو خوب تو] .آرزو [مینه بمونه] که [ام] .خوب [دوم]"}
    ]*/

    const isUrl = (text) => {
        const urlRegex = /^(https?:\/\/|www\.)[^\s]+$/;
        return urlRegex.test(text);
    };

    /*const chooseIcon = (item) => {
        if(item.via === 'link'){
            return(<GoLink />);
        }
        else if(item.via === 'upload'){
            return(<SlCloudUpload />);
        }
        else{
            return(<PiMicrophone />);
        }
    }*/

    //const [page, setPage] = useState(124);
    //const totalPages = 356;

    const handleChange = (event, value) => {
        setPage(value);
    };


    const [isArchiveOpen, setIsArchiveOpen] = useState(-1);

    const openArchiveItem = (index) => {
        if(index === isArchiveOpen){
            setIsArchiveOpen(-1);
        }
        else{
            setIsArchiveOpen(index);
        }
    }



    // backend:

    const [requests, setRequests] = useState([]);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const data = await listRequests();
                console.log(data);
                setRequests(data);
                
            } catch (err) {
                console.error('Fetch error:', err);
            }
        };

        fetchRequests();
    }, []);


    // pagination
    const [page, setPage] = useState(1);
    const itemsPerPage = 8;

    const indexOfLastItem = page * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = requests.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(requests.length / itemsPerPage);

    const handlePageChange = (event, value) => {
        setPage(value);
    };
    
    //

    const getFileExtension = (filename) => {
        return filename.split('.').pop();
    };

    const getMinutesSeconds = (duration) => {
        if (!duration) return '00:00';
        const parts = duration.split(':');
        const minutes = parseInt(parts[1]) || 0;
        const seconds = Math.floor(parseFloat(parts[2]) || 0);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const formatProcessedDate = (datetime) => {
        if (!datetime) return '';
        return datetime.slice(0, 10);
    }

    const getSourceType = (item) => {
        if (item?.filename?.startsWith('http')) {
            return(<GoLink />);
        }

        else if (item?.media_url?.includes('/media/files/')) {
            return(<SlCloudUpload />);
        }

        else{
            return(<PiMicrophone />);
        }
    };

    const getTypeClass = (item) => {
        if (item?.filename?.startsWith('http')) return 'bg-[#FF366C]';
        if (item?.media_url?.includes('/media/files/')) return 'bg-[#118AD3]';
        return 'bg-[#23C4AC]';
    };


    const handleDelete = async (requestId) => {
        setIsArchiveOpen(-1);
        try {
            await deleteRequest(requestId);
            setRequests(prevRequests => prevRequests.filter(item => item.id !== requestId));
            //console.log('success!!!');
        } catch (error) {
            console.error('Failed!!!', error);
        }
    };

    const handleDeleteClick = async (e, id) => {
        e.stopPropagation();
        await handleDelete(id);
    };


    return (
        <>
        <div className="h-full w-full">

            <div className="mr-[6%] mt-[3%]">
                <h5 className="text-[#23C4AC] text-2xl">آرشیو من</h5>
            </div>


            <div className="w-full overflow-x-auto custom-scrollbar">


                <div className="flex items-center justify-start gap-4 px-[5%] mt-4 text-gray-700 w-full overflow-x-auto translate-x-2" 
                style={{ minWidth: '1200px' }}>
                    <div className="w-[30px] flex-shrink-0">
                        <span></span>
                    </div>
                    <div className="w-[420px] flex-shrink-0 -translate-x-10">
                        <span>نام فایل</span>
                    </div>
                    <div className="w-[100px] flex-shrink-0 -translate-x-3">
                        <span>تاریخ بارگذاری</span>
                    </div>
                    <div className="w-[100px] flex-shrink-0">
                        <span>نوع فایل</span>
                    </div>
                    <div className="w-[60px] flex-shrink-0 translate-x-1">
                        <span>مدت زمان</span>
                    </div>
                    <div className="flex-shrink-0">
                        <span></span>
                    </div>
                </div>


                <div className="px-[5%] mt-[1%] my-[2%] h-[440px] overflow-y-auto overflow-x-auto w-full custom-scrollbar" 
                style={{ minWidth: '1200px' }}>
                

                {
                    currentItems?.length !== 0 && currentItems?.map((item, index) => {
                        return(
                            <div className={`${isArchiveOpen === index && 'border-2 border-[#23C4AC] rounded-xl my-2 p-1'}`}>
                                <div className="flex items-center justify-start gap-4 text-gray-600 w-full z-[999] relative
                                py-3 my-0 h-[12.5%] hover:shadow-lg rounded-xl cursor-pointer transition-all duration-200" 
                                key={index} onClick={() => openArchiveItem(index)}>
                                <div className="w-[30px] flex-shrink-0 pr-1">
                                    <div className={`w-[30px] h-[30px] rounded-full ${getTypeClass(item)}
                                    flex items-center justify-center text-white`}>
                                        <span>{getSourceType(item)}</span>
                                    </div>
                                </div>

                                <div className={`w-[420px] flex-shrink-0 overflow-hidden englishFont 
                                text-nowrap ${isUrl(item?.filename) && 'text-[#36b9ff]'}`}
                                dir={isUrl(item?.filename) ? 'ltr' : 'rtl'}>
                                    {
                                        
                                        <span>{item?.filename}</span>
                                    }
                                </div>
                                
                                <div className="w-[100px] text-xs englishFont flex-shrink-0">{formatProcessedDate(item?.processed)}</div>
                                
                                <div className="w-[100px] text-xs englishFont flex-shrink-0">{getFileExtension(item?.filename)}.</div>
                                
                                <div className="w-[60px] text-xs englishFont flex-shrink-0">{getMinutesSeconds(item?.duration)}</div>
                                
                                <div className="flex items-center gap-5 flex-shrink-0">
                                    <div className="cursor-pointer mx-[2px] text-lg group relative">
                                        <span>
                                            <MdOutlineFileDownload className="hover:text-[#23C4AC]" />
                                            <div className="absolute text-xs text-nowrap -right-[70px] -bottom-7 px-2 rounded-sm 
                                            py-1 shadow-sm shadow-gray-400 bg-white text-gray-500 hidden group-hover:block">
                                                <span className="englishFont">3.18</span> مگابایت
                                            </div>
                                        </span>
                                    </div>
                                    <div className="cursor-pointer mx-[2px] text-lg hover:text-[#23C4AC]"><span><FaRegFileWord /></span></div>
                                    <div className="cursor-pointer mx-[2px] text-lg hover:text-[#23C4AC]"><span><LuCopy /></span></div>
                                    <div className="cursor-pointer mx-[2px] text-lg flex items-center justify-center
                                    rounded-full hover:bg-[#FF366C] hover:text-white hover:p-[3px]" 
                                    onClick={(e) => handleDeleteClick(e, item?.id)}><span><BsTrash /></span></div>
                                </div>
                                </div>



                                {
                                    isArchiveOpen === index &&
                                    <div className="h-[400px] px-10 relative">
                                        <UploadBox
                                            setIsUploadingContentShown={true} 
                                            isLanMenuOpen={{name : 'فارسی'}}
                                            isNeededButtonTools={false}
                                            segments={item?.segments || []}
                                            audioUrl={item?.url}

                                            /* redux
                                            
                                            farsiText={farsiTextFromRedux}
                                            setFarsiText={(text) => dispatch(updateFarsiText(text))}
                                            englishText={englishTextFromRedux}
                                            setEnglishText={(text) => dispatch(updateEnglishText(text))}*/
                                            /*farsiText={localText}
                                            setFarsiText={handleTextChange}*/
                                        />  
                                    </div>
                                }



                            </div>
                        )
                    })
                }

            </div>
            </div>

            <div className="w-full">
                <div className="flex items-center justify-center">
                    <div className="absolute bottom-16">
                        <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                        size="medium"
                        sx={{
                            '& .Mui-selected': {
                                backgroundColor: '#23C4AC !important',
                                color: 'white',
                                '&:hover': {
                                  backgroundColor: '#23C4AC !important', 
                                },
                            },
                        }}
                        renderItem={(item) => (
                            <PaginationItem
                                slots={{
                                  previous: MdOutlineKeyboardArrowRight,
                                  next: MdOutlineKeyboardArrowLeft, 
                                }}
                                {...item}
                                />
                            )}
                        siblingCount={1}
                        boundaryCount={1}
                    />
                    </div>
                </div>
            </div>

        </div>
        </>
    );
}
 
export default Archive;