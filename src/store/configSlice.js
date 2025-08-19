import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  BASE_URL: "",
  featureFlag: false,
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    setConfig: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setConfig } = configSlice.actions;
export default configSlice.reducer;
