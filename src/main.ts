import { createApp } from 'vue'
  import { createRouter, createWebHistory } from "vue-router";
  import App from "./App.vue";
  

  import Frame from './pages/Frame.vue';
  import "./global.css";;

  interface Route {
    path: string;
    name: string;
    component: any;
  }


  const routes: Route[] = [{
          path: "/",
          name: "Frame",
          component: Frame
        }]

  const router = createRouter({
    history: createWebHistory(),
    routes,
  });

  router.beforeEach((toRoute, _, next) => {
    const metaTitle = toRoute?.meta?.title as string;
    const metaDesc = toRoute?.meta?.description as string;

    window.document.title = metaTitle || 'zhuzhuxia's-Team's-Project'
    if (metaDesc) {
      addMetaTag(metaDesc)
    }
    next();
  })
  
  const addMetaTag = (value: string) => {
    const element = document.querySelector(`meta[name='description']`);
    if (element) {
      element.setAttribute("content", value);
    }
  };

  

  createApp(App).use(router).mount('#app')
  
  export default router
