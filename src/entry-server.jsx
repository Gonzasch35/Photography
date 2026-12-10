import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.jsx'

export const render = () => renderToStaticMarkup(<App />)
