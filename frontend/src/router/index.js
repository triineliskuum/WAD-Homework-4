import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddPost from '../views/AddPost.vue'
import AboutView from '../views/AboutView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import PostView from '../views/PostView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: AddPost
  },
  {
    path: '/contact',
    name: 'contact',
    component: AboutView}, 

  {
    path: '/signup',
    name: 'signup',
    component: SignupView}
  ,
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/posts/:id',
    name: 'post',
    component: PostView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach(async(to, from, next) => {
  const publicPages = ['/login', '/signup', '/contact'];
  if (to.path === '/contact') {
    return next();
  }

  try {
    const response = await fetch('http://localhost:3000/auth/authenticated', {
      method: 'GET',
      credentials: 'include'
    });
    const data = await response.json();
    if (data.authenticated) {
      if (to.path === '/login' || to.path === '/signup') {
        return next('/');
      }
      return next();
    } else {
      if (publicPages.includes(to.path)) {
        return next();
      }
      return next('/login');
    }
  } catch (error) {
    if (publicPages.includes(to.path)) {
      return next();
    }
    return next('/login');
  }
});

export default router
