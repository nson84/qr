import { createRoot } from 'react-dom/client';
import { App } from './App';
import '../shared/base.css';
import '../templates/art.css';
import './studio.css';

createRoot(document.getElementById('root')!).render(<App />);
