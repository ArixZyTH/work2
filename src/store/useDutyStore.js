import { create } from "zustand";

const dutyStore = ()=> ({
    personnel:[],
    locaations:[],
    assignments:[],
    selectedLocationId:null,
    kaika:"ICE",
    jukkru:()=>console.Consolelog("jukkru!!!")
})


const useDutyStore = create(dutyStore);

export default useDutyStore;

