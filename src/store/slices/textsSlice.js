import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    farsiVoiceItems: [
        { time1: "00:03", time2: "00:00", text: "[با]" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "[با]" },
        { time1: "00:03", time2: "00:00", text: "و" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
    ],
    englishVoiceItems: [
        { time1: "00:03", time2: "00:00", text: "lili" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "take another walk out" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
        { time1: "00:03", time2: "00:00", text: "out [of] your fake world" },
        { time1: "00:03", time2: "00:00", text: "[---]" },
    ],
    farsiText: "[با][---][---] [با] و[---][---] [با][---][---][---][---] کجایی تو [خوش] می دیدی من خسته شدم [ما را] [به] این [زودی] چه جوری شد [عشق شدی] به این است[---] [آخرش] سی با فکر [و] چقدر [نزار می خوام] که [چشم تو] [و با رفت][---][---][---][---][---][---][---][---] سخت [آرام] ولی ازت می خوام[---] بر نگردی هر کسی که به [تو] باشه[---] کاشکی تو منو [بردی] [که چشمک][---] با[---][---][---][---][---] [ابو][---] [با] و و و و و [او]",
    englishText: "[---][---] Lili, take another walk out [of] your fake world [---][---] [Please] put all the drugs out of your hand [---][---] [---][---] You'll see that you can breathe without no back [up] [---][---] So much [stuff] you got to [understand] For every step [---][---] in any walkAny town of any thought[I'll] be your guideFor every street of [any] [sceneAny] place you've never [beenI'll] be your guide [---][---][---][---]",
    loading: false,
    error: null,
};

const textsSlice = createSlice({
    name: 'texts',
    initialState,
    reducers: {
        updateFarsiText: (state, action) => {
          state.farsiText = action.payload;
        },
        updateEnglishText: (state, action) => {
          state.englishText = action.payload;
        },
        updateFarsiVoiceItems: (state, action) => {
          state.farsiVoiceItems = action.payload;
        },
        updateEnglishVoiceItems: (state, action) => {
          state.englishVoiceItems = action.payload;
        },
        addFarsiVoiceItem: (state, action) => {
          state.farsiVoiceItems.push(action.payload);
        },
        addEnglishVoiceItem: (state, action) => {
          state.englishVoiceItems.push(action.payload);
        },
        updateFarsiVoiceItem: (state, action) => {
          const { index, item } = action.payload;
          if (state.farsiVoiceItems[index]) {
            state.farsiVoiceItems[index] = item;
          }
        },
        updateEnglishVoiceItem: (state, action) => {
          const { index, item } = action.payload;
          if (state.englishVoiceItems[index]) {
            state.englishVoiceItems[index] = item;
          }
        },
        setLoading: (state, action) => {
          state.loading = action.payload;
        },
        setError: (state, action) => {
          state.error = action.payload;
        },
        resetTexts: (state) => {
          state.farsiText = initialState.farsiText;
          state.englishText = initialState.englishText;
          state.farsiVoiceItems = initialState.farsiVoiceItems;
          state.englishVoiceItems = initialState.englishVoiceItems;
        },
    },
});


export const {
    updateFarsiText,
    updateEnglishText,
    updateFarsiVoiceItems,
    updateEnglishVoiceItems,
    addFarsiVoiceItem,
    addEnglishVoiceItem,
    updateFarsiVoiceItem,
    updateEnglishVoiceItem,
    setLoading,
    setError,
    resetTexts,
} = textsSlice.actions;


export const selectFarsiText = (state) => state.texts.farsiText;
export const selectEnglishText = (state) => state.texts.englishText;
export const selectFarsiVoiceItems = (state) => state.texts.farsiVoiceItems;
export const selectEnglishVoiceItems = (state) => state.texts.englishVoiceItems;
export const selectTextsLoading = (state) => state.texts.loading;
export const selectTextsError = (state) => state.texts.error;

export default textsSlice.reducer;