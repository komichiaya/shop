import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('@/pages/Index/indexPage.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/User/userLogin.vue'),
    },

    {
      path: '/filter',
      name: 'filter',
      component: () => import('@/pages/Filter/filterPage.vue'),
    },
    {
      path: '/goodsInfo/:id',
      name: 'goodsInfo',
      component: () => import('@/pages/GoodsInfoPage/goodsInfoPage.vue'),
    },
    {
      path: '/productCart/:userId',
      name: 'productCart',
      component: () => import('@/pages/ProductCart/productCart.vue'),
    },
    {
      path: '/userEdit/:userId',
      name: 'userEdit',
      component: () => import('@/pages/User/userEdit.vue'),
    },
    {
      path: "/order/:userId",
      name: "order",
      component: () => import('@/pages/Order/orderPage.vue'),
    },
    {
      path:"/orderDetail/:orderId",
      name:"orderDetail",
      component:() =>import('@/pages/Order/orderDetail.vue'),
    },
    {
      path:"/pay",
      name:"pay",
      component:() =>import('@/pages/Pay/payPage.vue'),
    },
    {
      path: '/test',
      component: () => import('@/pages/Test/testPage.vue'),
    },
    {
      redirect: '/',
      path: '/:anyCode?',
    },
  ],
})

export default router
