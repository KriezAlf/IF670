import { combineReducers } from '@reduxjs/toolkit'
import uploadStatsReducer from './uploadStats.slice'

const rootReducer = combineReducers({
  uploadStats: uploadStatsReducer,
})

export default rootReducer
