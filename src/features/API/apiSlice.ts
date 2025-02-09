import { createSlice } from "@reduxjs/toolkit";

const apiSlice = createSlice({
  name: "api",
  initialState: {
    apiKey: "367b59f3ed450c592ec0d62ac5aa1f11d5ca3e8c2563a77382a7fc3a1a9157ae",
    baseUrl: "https://api.mudimension.com:3000/api",
  },
  reducers: {},
});

export default apiSlice.reducer;
