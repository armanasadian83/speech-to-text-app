import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import './index.css'
import { createContext, useEffect, useState } from "react";
import Home from "./Pages/Home/Home";
import Navbar from "./Navbar/Navbar";
import Archive from "./Pages/Archive/Archive";
import LoginMenu from "./components/LoginInMenu";


//redux
import { useDispatch, useSelector } from 'react-redux';
import {
    selectFarsiText,
    selectEnglishText,
    selectFarsiVoiceItems,
    selectEnglishVoiceItems,
    updateFarsiText,
    updateEnglishText,
} from './store/slices/textsSlice';


export const MyContext = createContext();



function App() {
    const dispatch = useDispatch();

    const farsiText = useSelector(selectFarsiText);
    const englishText = useSelector(selectEnglishText);
    const farsiVoiceItems = useSelector(selectFarsiVoiceItems);
    const englishVoiceItems = useSelector(selectEnglishVoiceItems);

    /*const farsiVoiceItems = [
        { time1: "00:03", time2: "00:00", text: "[با]" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "[با]" },
        { time1: "00:03", time2: "00:00", text: "و" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
    ];

    const englishVoiceItems = [
        { time1: "00:03", time2: "00:00", text: "lili" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "take another walk out" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "out [of] your fake world" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
    ];

    const [farsiText, setFarsiText] = useState("[با][---][---] [با] و[---][---] [با][---][---][---][---] کجایی تو [خوش] می دیدی من خسته شدم [ما را] [به] این [زودی] چه جوری شد [عشق شدی] به این است[---] [آخرش] سی با فکر [و] چقدر [نزار می خوام] که [چشم تو] [و با رفت][---][---][---][---][---][---][---][---] سخت [آرام] ولی ازت می خوام[---] بر نگردی هر کسی که به [تو] باشه[---] کاشکی تو منو [بردی] [که چشمک][---] با[---][---][---][---][---] [ابو][---] [با] و و و و و [او]");
    const [englishText, setEnglishText] = useState("[---][---] Lili, take another walk out [of] your fake world [---][---] [Please] put all the drugs out of your hand [---][---] [---][---] You'll see that you can breathe without no back [up] [---][---] So much [stuff] you got to [understand] For every step [---][---] in any walkAny town of any thought[I'll] be your guideFor every street of [any] [sceneAny] place you've never [beenI'll] be your guide [---][---][---][---]");*/

    const values = {
        farsiVoiceItems,
        englishVoiceItems,
        farsiText,
        setFarsiText: (text) => dispatch(updateFarsiText(text)),
        englishText,
        setEnglishText: (text) => dispatch(updateEnglishText(text)),
    };

    return (
      <>
        <div className="flex w-screen">
            <BrowserRouter>
                <MyContext.Provider value={values}>
                    <div className="fixed w-[150px] h-full rounded-tl-xl rounded-bl-xl 
                    bg-gradient-to-b from-[#01a88c] to-[#00C69C] max-[500px]:hidden">
                        <Navbar />
                    </div>

                    <div>
                        <LoginMenu />
                    </div>

                    <div className="mr-[150px] p-6 w-full max-[500px]:mr-0">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/archive" element={<Archive />} />
                        </Routes>
                    </div>
                </MyContext.Provider>
            </BrowserRouter>
        </div>
      </>
   )
}

export default App;
