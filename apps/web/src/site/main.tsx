import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import '../shared/base.css';
import '../templates/art.css';
import './studio.css';
import '../shared/glass/glass.css';

const Showcase = lazy(() => import('../showcase/Showcase'));
const LoginDemo = lazy(() => import('../login-demo/LoginDemo'));
const path = window.location.pathname.replace(/\/$/, '');
const Page = path === '/showcase' ? Showcase : path === '/login-demo' ? LoginDemo : App;

if (Page === Showcase) document.title = 'Liquid Glass UI Kit · Quà Nhỏ';
if (Page === LoginDemo) document.title = 'Đăng nhập mẫu · Quà Nhỏ';

createRoot(document.getElementById('root')!).render(
  <Suspense fallback={<p role="status">Đang tải…</p>}><Page /></Suspense>,
);
