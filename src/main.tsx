import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// StrictMode intentionally omitted: page-flip manipulates the DOM directly
// and is incompatible with StrictMode's double-effect behaviour.
createRoot(document.getElementById('root')!).render(<App />)
