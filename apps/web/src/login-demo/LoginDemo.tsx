import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Gift } from 'lucide-react';
import { Glass, trackGlass } from '../shared/glass/Glass';
import './login.css';

type Mode = 'login' | 'reset' | 'signup';
const titles = { login:'Đăng nhập', reset:'Khôi phục mật khẩu', signup:'Tạo tài khoản' };
const emailKey = 'qr-video:demo-email';

export default function LoginDemo() {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState(() => localStorage.getItem(emailKey) ?? '');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [remember, setRemember] = useState(Boolean(email));
  const [result, setResult] = useState('');

  function changeMode(next: Mode) {
    setMode(next);
    setPassword('');
    setVisible(false);
    setResult('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === 'login') {
      if (remember) localStorage.setItem(emailKey, email);
      else localStorage.removeItem(emailKey);
    }
    setPassword('');
    setVisible(false);
    setResult({
      login:'Bạn đã hoàn tất luồng đăng nhập mẫu.',
      reset:'Đã hoàn tất mô phỏng yêu cầu khôi phục. Không có email nào được gửi.',
      signup:'Đã hoàn tất mô phỏng đăng ký. Không có tài khoản nào được tạo.',
    }[mode]);
  }

  return (
    <main className="login-demo" onPointerMove={trackGlass}>
      <div className="login-scene" aria-hidden="true"><i /><i /><i /></div>
      <nav aria-label="Điều hướng trang mẫu"><a className="button ghost" href="/showcase"><ArrowLeft size={17} /> Showcase</a></nav>
      <Glass className="login-panel" optical refraction={19}>
        <span className="login-brand"><Gift size={19} /> Quà Nhỏ Studio</span>
        <h1>{titles[mode]}</h1>
        <p>Trang mẫu. Hãy dùng thông tin giả để thử.</p>
        <form onSubmit={submit} autoComplete="off">
          <label>Email<input autoComplete="off" type="email" placeholder="ban@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          {mode !== 'reset' && <div className="login-password">
            <label>Mật khẩu<input autoComplete="new-password" type={visible ? 'text' : 'password'} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
            <button type="button" className="icon-button" aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>}
          {mode === 'login' && <div className="login-options">
            <label><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Ghi nhớ email</label>
            <button className="login-link" type="button" onClick={() => changeMode('reset')}>Quên mật khẩu?</button>
          </div>}
          <button type="submit" className="button login-submit">{mode === 'reset' ? 'Thử gửi yêu cầu' : titles[mode]}</button>
        </form>
        <p className="login-result" role="status">{result}</p>
        {mode === 'login' ? <p>Chưa có tài khoản? <button type="button" className="login-link" onClick={() => changeMode('signup')}>Đăng ký</button></p>
          : <button type="button" className="login-link" onClick={() => changeMode('login')}>Quay lại đăng nhập</button>}
      </Glass>
    </main>
  );
}
