import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, Bell, Check, Command, Heart, LoaderCircle, Plus, Search } from 'lucide-react';
import { Glass, OpticalScene, trackGlass } from '../shared/glass/Glass';
import { readPreference, writePreference } from '../shared/preferences';
import './showcase.css';

const controls = [
  ['opacity', 'Độ đục', 15, 95, 15, '--glass-opacity', '%'],
  ['blur', 'Độ mờ', 0, 20, 20, '--glass-blur', 'px'],
  ['edgeShift', 'Lệch phản xạ mép', 0, 12, 12, null, ''],
  ['depth', 'Độ dày', 2, 5, 4, '--glass-depth', 'px'],
  ['glow', 'Ánh sáng viền', 0, 100, 100, '--glass-glow', '%'],
  ['shadow', 'Bóng đổ', 0, 40, 40, '--glass-shadow', '%'],
  ['dispersion', 'Tán sắc', 0, 65, 65, '--glass-dispersion', '%'],
  ['speed', 'Thời lượng chuyển động', .5, 2, 2, '--glass-speed', ''],
  ['radius', 'Bo góc', 8, 28, 28, '--glass-radius', 'px'],
] as const;
const samples = [
  { name:'Thiệp Galaxy', type:'Kỷ niệm', status:'Bản nháp' },
  { name:'Chúc mừng sinh nhật', type:'Sinh nhật', status:'Đã xem' },
  { name:'Thư gửi người thương', type:'Tình yêu', status:'Bản nháp' },
  { name:'Một ngày đáng nhớ', type:'Kỷ niệm', status:'Đã xem' },
];
const crystals = [
  ['clear', 'Pure Crystal'], ['frosted', 'Kính mờ'], ['blue', 'Glacier Blue'], ['aqua', 'Aqua Crystal'], ['jade', 'Jade Crystal'],
  ['amethyst', 'Amethyst'], ['rose', 'Rose Quartz'], ['champagne', 'Champagne'], ['smoky', 'Smoky Crystal'],
  ['petrol', 'Petrol Crystal'], ['pearl', 'Warm Pearl'],
];
const tabs = ['Tổng quan', 'Bản nháp', 'Yêu thích'];
const scenes = [
  ['cats', 'Ảnh mèo'], ['light', 'Trắng sữa'], ['ice', 'Xanh băng'],
  ['optical', 'Môi trường quang học'], ['dark', 'Tối'], ['grid', 'Có chi tiết'],
];
const settingsKey = 'showcase-settings';
const settingsVersion = 1;

type Settings = {
  values: Record<string, number>;
  scene: string;
  crystal: string;
  background: string;
};

function loadSettings(): Settings {
  const saved = readPreference<(Partial<Settings> & { version?: number }) | null>(settingsKey, null);
  return {
    values: Object.fromEntries(controls.map(([key, , min, max, initial]) => {
      const value = saved?.values?.[key];
      if (key === 'depth' && value === 2 && saved?.version === undefined) return [key, initial];
      return [key, typeof value === 'number' && value >= min && value <= max ? value : initial];
    })),
    scene: scenes.find(([key]) => key === saved?.scene)?.[0] ?? 'cats',
    crystal: crystals.find(([key]) => key === saved?.crystal)?.[0] ?? 'blue',
    background: typeof saved?.background === 'string' && /^#[\da-f]{6}$/i.test(saved.background)
      ? saved.background
      : '#f7f6f0',
  };
}

export default function Showcase() {
  const [settings, setSettings] = useState(loadSettings);
  const { values, scene, crystal, background } = settings;
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [progress, setProgress] = useState(45);
  const [preview, setPreview] = useState(false);
  const [file, setFile] = useState('');
  const modal = useRef<HTMLDialogElement>(null);
  const command = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const filtered = samples.filter((item) => item.name.toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi')) && (!filter || item.status === filter));
  const style = Object.fromEntries(controls.flatMap(([key, , , , , variable, unit]) =>
    variable ? [[variable, values[key] + unit]] : [],
  )) as CSSProperties;
  Object.assign(style, { '--scene-base': background });

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(''), 3600);
    return () => window.clearTimeout(timeout);
  }, [notice]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function updateSettings(changes: Partial<Settings>) {
    const next = { ...settings, ...changes };
    setSettings(next);
    writePreference(settingsKey, { ...next, version: settingsVersion });
  }

  function simulateLoading() {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setNotice('Đã hoàn tất thao tác mẫu.');
    }, 950);
  }

  return (
    <main className={scene === 'cats' ? 'glass-page showcase cat-background' : 'glass-page showcase'} data-theme={scene} style={style} onPointerMove={trackGlass}>
      {scene === 'optical' && <OpticalScene />}
      <nav className="kit-nav" aria-label="Điều hướng showcase">
        <a className="button ghost" href="/"><ArrowLeft size={17} /> Studio</a>
        <a className="button secondary" href="/login-demo">Đăng nhập mẫu</a>
      </nav>
      <Glass className="kit-hero" optical edgeShift={values.edgeShift}>
        <h1>Liquid Glass UI Kit</h1>
        <p>Thử ánh sáng, độ dày và phản xạ mép trên các thành phần tương tác.</p>
        <a href="#vat-lieu" className="button primary">Tùy chỉnh vật liệu</a>
      </Glass>
      <div className="kit-layout">
        <Glass className="kit-settings" optical edgeShift={values.edgeShift}>
          <h2 id="vat-lieu">Vật liệu và giao diện</h2>
          <label className="kit-range">Nền kiểm thử<select value={scene} onChange={(event) => updateSettings({ scene: event.target.value })}>
            {scenes.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select></label>
          <label className="kit-range">Màu kính<select value={crystal} onChange={(event) => updateSettings({ crystal: event.target.value })}>
            {crystals.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select></label>
          <label className="kit-color">Màu nền <input type="color" value={background} onChange={(event) => updateSettings({ background: event.target.value })} /></label>
          {controls.map(([key, label, min, max, , , unit]) => (
            <label className="kit-range" key={key}>
              <span>{label} <output>{values[key]}{unit}</output></span>
              <input type="range" min={min} max={max} step={key === 'speed' ? .1 : 1} value={values[key]}
                onChange={(event) => updateSettings({ values: { ...values, [key]: Number(event.target.value) } })} />
            </label>
          ))}
        </Glass>
        <div className="kit-collections">
          <Glass>
            <h2>Nút</h2>
            <div className="kit-row">
              <button className="button" data-crystal={crystal} onClick={() => setNotice('Đã chọn kính màu.')}>Kính màu</button>
              <button className="button secondary" data-crystal="clear" onClick={() => setNotice('Đã chọn thao tác phụ.')}>Kính trong</button>
              <button className="button outline" onClick={() => modal.current?.showModal()}>Xem chi tiết</button>
              <button className="button ghost" onClick={() => setNotice('Đã chọn nút trong suốt.')}>Trong suốt</button>
              <button className="icon-button favorite" aria-label="Yêu thích" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}><Heart size={19} fill={favorite ? 'currentColor' : 'none'} /></button>
              <button className="button fab primary" aria-label="Thêm mục" onClick={() => setNotice('Đã thêm mục mẫu.')}><Plus size={21} /></button>
              <button className="button danger" onClick={() => modal.current?.showModal()}>Xóa mẫu</button>
              <button className="button secondary" disabled={loading} onClick={simulateLoading}>{loading ? <span role="status"><LoaderCircle className="glass-spinner" size={17} /> Đang tải</span> : 'Thử tải'}</button>
              <button className="button" disabled>Vô hiệu hóa</button>
            </div>
          </Glass>
          <Glass>
            <h2>Biểu mẫu</h2>
            <form className="kit-form" onSubmit={(event) => { event.preventDefault(); setNotice('Biểu mẫu hợp lệ.'); }}>
              <label>Tên dự án<input required placeholder="Nhập tên dự án" /></label>
              <label>Mật khẩu mẫu<input type="password" minLength={8} placeholder="Tối thiểu 8 ký tự" /></label>
              <label>Tìm kiếm<input type="search" placeholder="Tìm theo tên" /></label>
              <label>Số lượng<input type="number" min={1} defaultValue={1} /></label>
              <label>Dịp<select><option>Sinh nhật</option><option>Kỷ niệm</option></select></label>
              <label>Nhãn<select multiple defaultValue={['Galaxy']}><option>Galaxy</option><option>Thiệp</option><option>Ảnh</option></select></label>
              <label>Ngày gửi<input type="date" /></label>
              <label>Tệp đính kèm<input type="file" onChange={(event) => setFile(event.target.files?.[0]?.name ?? '')} />{file && <small>{file}</small>}</label>
              <label className="kit-wide">Ghi chú<textarea rows={2} /></label>
              <p className="kit-feedback kit-wide"><span>Lỗi · Hãy nhập tên</span><span>Hợp lệ · Số lượng đúng</span><span>Lưu ý · Tệp chỉ dùng thử</span></p>
              <button className="button primary">Kiểm tra biểu mẫu</button>
            </form>
          </Glass>
          <Glass>
            <h2>Điều hướng và lựa chọn</h2>
            <div className="kit-tabs" aria-label="Điều hướng dự án" style={{ '--selected': tab } as CSSProperties}>
              {tabs.map((label, index) => <button key={label} aria-pressed={tab === index} onClick={() => setTab(index)}>{label}</button>)}
            </div>
            <p role="status">Đang xem {tabs[tab].toLowerCase()}</p>
            <div className="kit-row">
              <label className="kit-switch"><input className="crystal-switch" type="checkbox" role="switch" /> Bật thông báo mẫu</label>
              <label><input type="checkbox" /> Ghim dự án</label>
              <label><input type="radio" name="visibility" defaultChecked /> Riêng tư</label>
              <label><input type="radio" name="visibility" /> Chia sẻ</label>
              <button className="button ghost" onClick={() => command.current?.showModal()}><Command size={17} /> Tìm lệnh</button>
            </div>
            <details><summary>Điều hướng khác</summary>
              <nav className="kit-row" aria-label="Đường dẫn"><a href="/">Studio</a><span aria-hidden="true">/</span><a href="/showcase" aria-current="page">Showcase</a></nav>
              <nav className="kit-row kit-dock" aria-label="Thanh thao tác"><a className="button outline" href="#du-lieu">Dữ liệu</a><a className="button outline" href="#chuyen-dong">Chuyển động</a></nav>
            </details>
          </Glass>
          <Glass>
            <h2>Thẻ và bảng điều khiển</h2>
            <div className="kit-cards">
              <Glass className="glass-tilt" optical edgeShift={values.edgeShift}><h3>Thiệp Galaxy</h3><p>Mẫu quà kỷ niệm</p><a className="button secondary" href="/">Dùng mẫu</a></Glass>
              <Glass className="glass-tilt"><h3><span className="kit-avatar" aria-hidden="true">QN</span> Quà Nhỏ</h3><p>Hồ sơ mẫu</p></Glass>
              <Glass><h3>{samples.length} dự án</h3><p>{samples.filter((item) => item.status === 'Bản nháp').length} bản nháp</p></Glass>
            </div>
          </Glass>
          <Glass>
            <h2>Phản hồi và lớp phủ</h2>
            <div className="kit-row">
              <button className="button primary" onClick={() => modal.current?.showModal()}>Mở hộp thoại</button>
              <button className="button outline" onClick={() => setNotice('Đây là thông báo mẫu.')}><Bell size={18} /> Hiện thông báo</button>
              <details className="kit-popover"><summary>Cập nhật</summary><p>Không có cập nhật mới.</p></details>
              <button className="button ghost kit-tooltip" aria-describedby="kit-tip">Gợi ý<span id="kit-tip" role="tooltip">Mở bằng chuột hoặc bàn phím.</span></button>
            </div>
          </Glass>
          <Glass>
            <h2 id="du-lieu">Dữ liệu mẫu</h2>
            <div className="kit-form">
              <label>Tìm dự án<input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(0); }} /></label>
              <label>Trạng thái<select value={filter} onChange={(event) => { setFilter(event.target.value); setPage(0); }}><option value="">Tất cả</option><option>Bản nháp</option><option>Đã xem</option></select></label>
            </div>
            {filtered.length ? <div className="kit-table"><table><thead><tr><th scope="col">Tên</th><th scope="col">Dịp</th><th scope="col">Trạng thái</th></tr></thead><tbody>
              {filtered.slice(page * 2, page * 2 + 2).map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.type}</td><td><span className="kit-badge">{item.status}</span></td></tr>)}
            </tbody></table></div> : <p role="status">Không tìm thấy dự án.</p>}
            <div className="kit-row">
              <button className="button outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Trang trước</button>
              <button className="button outline" disabled={(page + 1) * 2 >= filtered.length} onClick={() => setPage(page + 1)}>Trang sau</button>
            </div>
            <details><summary>Thông tin dữ liệu</summary><p>Mỗi trang hiển thị tối đa hai dự án mẫu.</p></details>
          </Glass>
          <Glass>
            <h2 id="chuyen-dong">Thử chuyển động</h2>
            <button className="button outline" aria-pressed={preview} onClick={() => setPreview(!preview)}>Thử nghiêng thẻ</button>
            <div className="kit-motion glass-tilt" data-preview={preview}><span className="kit-liquid" aria-hidden="true" /><span className="kit-skeleton" aria-hidden="true" /><span>Mẫu tải nội dung</span></div>
            <label className="kit-range">Tiến độ<input type="range" value={progress} onChange={(event) => setProgress(Number(event.target.value))} /></label>
            <progress value={progress} max={100} aria-label="Tiến độ mẫu" />
          </Glass>
        </div>
      </div>
      <dialog ref={modal} className="glass glass-dialog"><h2>Hộp thoại mẫu</h2><p>Thử đóng bằng nút bên dưới hoặc phím Escape.</p><form method="dialog"><button className="button primary">Đóng</button></form></dialog>
      <dialog ref={command} className="glass glass-dialog"><h2><Search size={19} /> Tìm lệnh</h2><form method="dialog" className="kit-row"><a className="button secondary" href="/login-demo">Mở đăng nhập mẫu</a><button className="button outline" onClick={() => document.getElementById('du-lieu')?.scrollIntoView()}>Xem dữ liệu</button><button className="button ghost">Đóng</button></form></dialog>
      <div className="kit-toast" role="status">{notice && <span><Check size={18} /> {notice}</span>}</div>
    </main>
  );
}
