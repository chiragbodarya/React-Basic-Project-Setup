import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const initialState: UserState = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      return { ...state, ...action.payload };
    },
    updateUserField: (
      state,
      action: PayloadAction<{ field: keyof UserState; value: string }>
    ) => {
      state[action.payload.field] = action.payload.value;
    },
    clearUser: () => initialState,
  },
});

// Export actions
export const { setUser, updateUserField, clearUser } = userSlice.actions;

// Export reducer
export default userSlice.reducer;
