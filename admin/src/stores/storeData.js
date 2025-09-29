import {ref, computed, onMounted} from 'vue'
import { defineStore } from 'pinia'
import axios from "axios";

export const useDataStore = defineStore('AdminStore', () => {
    axios.defaults.headers.common["Authorization"] =
        "Bearer " + localStorage.getItem("token");
    const slidOpen = ref(true)

    return {slidOpen}
})