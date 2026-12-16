import {initNavigationScroll} from './nav-scroll.js'
import {initAppVotes} from './app-votes.js'
import {initAppearance} from './appearance.js'
import './style.css'
import './admin-dashboard.css'
import './infrastructure.css'
import './personal-dashboard.css'
import './app.js'
import { initAuth } from './auth.js'
initAppearance()
initAppVotes()
initAuth()

initNavigationScroll()

const footerYear=document.getElementById('footer-year')
if(footerYear)footerYear.textContent=String(new Date().getFullYear())
