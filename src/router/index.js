import { createRouter, createWebHistory } from 'vue-router'
import TodosAll from '../components/TodosAll.vue'
import TodosFinished from '../components/TodosFinished.vue'
import TodoDetail from '../components/TodoDetail.vue'

const routes = [
  { path: '/todos', component: TodosAll },
  { path: '/todos/finished', component: TodosFinished },
  { path: '/todos/:id', component: TodoDetail }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
