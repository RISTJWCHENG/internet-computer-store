import {initAppRatings} from './app-ratings.js'
import {initNavigationScroll} from './nav-scroll.js'
import {initAppLikes} from './app-likes.js'
import {initAppearance} from './appearance.js'
import './style.css'
import './admin-dashboard.css'
import './infrastructure.css'
import './personal-dashboard.css'
import './mobile-store.css'
import './mobile-home.css'
import './app.js'
import { initAuth } from './auth.js'
initAppearance()
initAppLikes()
initAppRatings()
initAuth().finally(()=>window.dispatchEvent(new Event('catalog:session-ready')))

initNavigationScroll()
