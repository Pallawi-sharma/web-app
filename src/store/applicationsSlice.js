import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "http://localhost:3000/api/places";

// Thunks
export const fetchApplications = createAsyncThunk(
  "applications/fetchApplications",
  async () => {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  }
);

export const createApplication = createAsyncThunk(
  "applications/createApplication",
  async (newApplication) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newApplication),
    });

    if (!res.ok) {
      throw new Error("Failed to create application");
    }

    return await res.json();
  }
);

export const updateApplication = createAsyncThunk(
  "applications/updateApplication",
  async ({ id, data }) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT", // Or change to PATCH if you're partially updating
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update");
    return await res.json();
  }
);

export const deleteApplication = createAsyncThunk(
  "applications/deleteApplication",
  async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete");
    return id;
  }
);

// Slice
const applicationsSlice = createSlice({
  name: "applications",
  initialState: {
    list: [],
    loading: false,
    error: null,
    status: "idle",
    createStatus: "idle",
    updateStatus: "idle"
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchApplications.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchApplications.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Create
      .addCase(createApplication.pending, (state) => {
        state.createStatus = "loading";
      })
      .addCase(createApplication.fulfilled, (state, action) => {
        state.createStatus = "succeeded";
        state.list.push(action.payload);
      })
      .addCase(createApplication.rejected, (state, action) => {
        state.createStatus = "failed";
        state.error = action.error.message;
      })

      // Update
      .addCase(updateApplication.fulfilled, (state, action) => {
         state.updateStatus = "succeeded";
        const updated = action.payload;
        const index = state.list.findIndex((app) => app.id === updated.id);
        if (index !== -1) {
          state.list[index] = {
            ...state.list[index],
            ...updated,
          };
        } else {
          // Optionally add if it doesn't exist
          state.list.push(updated);
        }
      })
      .addCase(updateApplication.pending, (state) => {
        state.updateStatus = "updating";
      })
      .addCase(updateApplication.rejected, (state, action) => {
        state.updateStatus = "failed";
        state.error = action.error.message;
      })

      // Delete
      .addCase(deleteApplication.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item.id !== action.payload);
      });
  },
});

export default applicationsSlice.reducer;
