import axios from "axios";

axios.defaults.baseURL = "http://inci.khaleeafashion.com/";
axios.defaults.headers.common["Authorization"] =
    "Bearer " + localStorage.getItem("token");