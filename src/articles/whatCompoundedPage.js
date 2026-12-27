import '../styles/editorial.css'
import { WHAT_COMPOUNDED_ARTICLE } from './data/whatCompounded.js'
import { WHAT_COMPOUNDED_EXHIBITS } from './exhibits/whatCompoundedExhibits.js'
import { mountDynamicArticle } from './engine.js'

mountDynamicArticle(WHAT_COMPOUNDED_ARTICLE, WHAT_COMPOUNDED_EXHIBITS)
