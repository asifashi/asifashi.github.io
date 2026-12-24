import { createRoot, hydrateRoot } from 'react-dom/client'
import { Portfolio } from './Portfolio'
import './styles.css'

const root = document.getElementById('root')!
const page = <Portfolio full={document.documentElement.dataset.portfolio === 'fullstack'} />
if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
