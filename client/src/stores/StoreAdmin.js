import {ref, computed, onMounted} from 'vue'
import { defineStore } from 'pinia'
import axios from "axios";

export const useAdminStore = defineStore('admin', () => {
  const slidOpen = ref(true)
  const dashStep = ref(1)
  const openForm = ref(0)
  const notifications = ref()
  const alert = ref({
    id: "",
    open: false,
    title: "",
    description: "",
    number: 0
  })
  const allNews = ref([])
  const allComplaints = ref([])
  const newsData = ref({
    title : "",
    description : "",
    image: null,
  })
  const scrollStatusNews = ref(false)
  const scrollStatusComplaints = ref(false)


  const getIndexNews = async (page,category, sort_by, search)=>{
    const {data} = await axios.get(`api/v1/news/`)
    allNews.value.push(...data.data)
    data.data[0] === undefined ? scrollStatusNews.value = false : scrollStatusNews.value = true

  }
  onMounted(async ()=>{await getIndexNews()})


  const getShowNews = async ()=>{
    const {data} = await axios.get(`api/v1/news/`)
    newsData.value = data.data
  }

  const formPostNews = async () =>{
    const {data} = await axios.post(`api/v1/news/`, newsData.value)
    return data
  }

  const formPutNews = async (id) =>{
    const {data} = await axios.put(`api/v1/news/${id}`, newsData.value)
    return data
  }

  const formDeleteNews = async (id) =>{
    const {data} = await axios.delete(`api/v1/news/${id}`)
    return data
  }

  return {notifications, getIndexNews, allNews, newsData, formPostNews ,getShowNews, formPutNews, formDeleteNews, alert, dashStep, openForm, slidOpen, allComplaints, scrollStatusNews, scrollStatusComplaints }
})
