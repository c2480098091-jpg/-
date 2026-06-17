import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/views/Layout.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '数据概览' }
      },
      {
        path: 'species',
        name: 'SpeciesList',
        component: () => import('@/views/species/List.vue'),
        meta: { title: '生物管理' }
      },
      {
        path: 'species/create',
        name: 'SpeciesCreate',
        component: () => import('@/views/species/Edit.vue'),
        meta: { title: '添加生物' }
      },
      {
        path: 'species/edit/:id',
        name: 'SpeciesEdit',
        component: () => import('@/views/species/Edit.vue'),
        meta: { title: '编辑生物' }
      },
      {
        path: 'articles',
        name: 'ArticlesList',
        component: () => import('@/views/articles/List.vue'),
        meta: { title: '科普文章' }
      },
      {
        path: 'articles/create',
        name: 'ArticlesCreate',
        component: () => import('@/views/articles/Edit.vue'),
        meta: { title: '添加文章' }
      },
      {
        path: 'articles/edit/:id',
        name: 'ArticlesEdit',
        component: () => import('@/views/articles/Edit.vue'),
        meta: { title: '编辑文章' }
      },
      {
        path: 'users',
        name: 'UsersList',
        component: () => import('@/views/users/List.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: 'categories',
        name: 'Categories',
        component: () => import('@/views/Categories.vue'),
        meta: { title: '分类管理' }
      },
      {
        path: 'achievements',
        name: 'Achievements',
        component: () => import('@/views/Achievements.vue'),
        meta: { title: '成就管理' }
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/Settings.vue'),
        meta: { title: '系统设置' }
      }
    ]
  }
]

const router = new VueRouter({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes
})

export default router
