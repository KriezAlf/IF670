import { createSlice } from '@reduxjs/toolkit'

interface OperationStats {
  success: number
  fail: number
}

interface UploadStatsState {
  db: OperationStats
  notification: OperationStats
}

const initialState: UploadStatsState = {
  db: { success: 0, fail: 0 },
  notification: { success: 0, fail: 0 },
}

const uploadStatsSlice = createSlice({
  name: 'uploadStats',
  initialState,
  reducers: {
    dbSuccess(state) {
      state.db.success += 1
    },
    dbFail(state) {
      state.db.fail += 1
    },
    notificationSuccess(state) {
      state.notification.success += 1
    },
    notificationFail(state) {
      state.notification.fail += 1
    },
  },
})

export const { dbSuccess, dbFail, notificationSuccess, notificationFail } =
  uploadStatsSlice.actions
export default uploadStatsSlice.reducer
