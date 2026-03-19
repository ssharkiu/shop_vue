import{ createRouter,createWebHashHistory}from "vue-router";
import Home from "@/pages/Home/home.vue";
const routes=createRouter({
    history:createWebHashHistory(),
    routes:[
     {
         path: "/",
      name: "Home",
      component: Home
     }
    ]
});

 export default routes;     