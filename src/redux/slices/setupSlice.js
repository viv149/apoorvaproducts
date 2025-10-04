import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  websiteSetup: null,
};

const websiteSetupSlice = createSlice({
  name: "websiteSetup", 
  initialState,
  reducers: {
    setWebsiteSetup: (state, action) => {
      state.websiteSetup = action.payload;
    },
  },
});

export const { setWebsiteSetup } = websiteSetupSlice.actions;
export default websiteSetupSlice.reducer;
