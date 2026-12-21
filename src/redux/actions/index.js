import { createAsyncThunk } from "@reduxjs/toolkit";
import api from './../../utils/api';
import API_PARAMS from './../../utils/constant';

export const getFligts =   createAsyncThunk("flight/getFlights", async () => {
    const res = await api.get("/flights/list-in-boundary", {params:API_PARAMS });

    const formatted = res.data.aircraft.map((item) => ({
        id:item[0],
        callsign:item[1],
        lat:item[2],
        lon:item[3],
        track:item[4],
        alt:item[5],
        speed:item[6],
    }))
    return formatted;
    return res.data


})


export const getDetails = createAsyncThunk("detail/getDetails", async(id)=> {
    const res = await api.get("/flights/detail", {params: { flight:id}})
    return res.data
})