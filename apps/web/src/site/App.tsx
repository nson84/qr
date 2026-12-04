import { CrystalGift, Glass, OpticalScene, trackGlass } from '../shared/glass/Glass';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { ArrowDown, ArrowRight, Gift, UserRound, Bell, ChevronDown, CircleHelp, Folder, Heart, House, Image, Plus, Search, Settings, Layers3, Maximize, Minimize } from 'lucide-react';
import { GiftEditor } from '../editor/GiftEditor';
import { readDraft, type Draft } from '../shared/drafts';
import { readPreference, writePreference } from '../shared/preferences';
import { templates, type Template } from '../templates/catalog';
import { TemplateArt } from '../templates/TemplateArt';

type Gallery = 'all' | 'drafts' | 'favorites';

const minSidebar = 184;
const maxSidebar = 360;

const galleryTitles = { all: 'Thư viện mẫu', drafts: 'Bản nháp của bạn', favorites: 'Mẫu yêu thích' };

function searchable(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Mark}/gu, '').replaceAll('đ', 'd');
}

export function App() {
  const studio = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLElement>(null);
  const resizeStart = useRef<{ x: number; width: number } | null>(null);
  const [sidebarWidth, setSidebarWidth] = useState(220);
  const [fullScreen, setFullScreen] = useState(false);
  const [fullScreenError, setFullScreenError] = useState(false);
  const [editing, setEditing] = useState<Template>();
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [section, setSection] = useState<Gallery | 'home' | 'settings'>('home');
  const gallery = section === 'home' || section === 'settings' ? 'all' : section;
  const [filter, setFilter] = useState('');
  const [favorites, setFavorites] = useState(() => readPreference<Template['id'][]>('favorites', []));
  const [motion, setMotion] = useState(() => readPreference('motion', true));
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [draftError, setDraftError] = useState(false);
  const [menu, setMenu] = useState<'notices' | 'help' | 'profile' | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all(templates.map(({ id }) => readDraft(id))).then((results) => {
      if (active) setDrafts(results.filter((draft): draft is Draft => Boolean(draft)));
    }).catch(() => { if (active) setDraftError(true); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const syncFullScreen = () => setFullScreen(document.fullscreenElement === studio.current);
    document.addEventListener('fullscreenchange', syncFullScreen);
    return () => document.removeEventListener('fullscreenchange', syncFullScreen);
  }, []);

  async function toggleFullScreen() {
    setFullScreenError(false);
    try {
      if (document.fullscreenElement === studio.current) await document.exitFullscreen();
      else await studio.current?.requestFullscreen();
    } catch {
      setFullScreenError(true);
    }
  }

  function resizeSidebar(width: number) {
    setSidebarWidth(Math.max(minSidebar, Math.min(maxSidebar, Math.round(width))));
  }

  function startResize(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeStart.current = { x: event.clientX, width: sidebarWidth };
  }

  function moveResize(event: PointerEvent<HTMLDivElement>) {
    const start = resizeStart.current;
    if (start && event.currentTarget.hasPointerCapture(event.pointerId)) {
      resizeSidebar(start.width + event.clientX - start.x);
    }
  }

  function resizeByKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowLeft: -16, ArrowRight: 16 }[event.key];
    if (step === undefined && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    resizeSidebar(event.key === 'Home' ? minSidebar : event.key === 'End' ? maxSidebar : sidebarWidth + (step ?? 0));
  }

  function openGallery(mode: Gallery) {
    setEditing(undefined);
    setSection(mode);
    setFilter('');
    requestAnimationFrame(() => document.getElementById('thu-vien')?.scrollIntoView({ block: 'start' }));
  }

  function goHome() {
    setEditing(undefined);
    setSection('home');
    setFilter('');
    content.current?.scrollTo({ top: 0 });
  }

  function editTemplate(template: Template) {
    setEditing(template);
    content.current?.scrollTo({ top: 0 });
  }

  function closeEditor() {
    setEditing(undefined);
    requestAnimationFrame(() => document.getElementById('library-title')?.focus());
  }

  function openSettings(event: MouseEvent<HTMLAnchorElement>) {
    setMenu(null);
    setSection('settings');
    setFilter('');
    if (!editing) return;
    event.preventDefault();
    setEditing(undefined);
    requestAnimationFrame(() => document.getElementById('tuy-chon')?.scrollIntoView());
  }

  function toggleFavorite(id: Template['id']) {
    const next = favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
    setFavorites(next);
    writePreference('favorites', next);
  }

  const visible = templates.filter((template) => {
    if (gallery === 'drafts' && !drafts.some(({ id }) => id === template.id)) return false;
    if (gallery === 'favorites' && !favorites.includes(template.id)) return false;
    return searchable(`${template.name} ${template.category}`).includes(searchable(filter.trim()));
  });

  return (
    <div ref={studio} className="studio" style={{ '--sidebar-width': `${sidebarWidth}px` } as CSSProperties} data-motion={motion} onPointerMove={trackGlass}>
      <OpticalScene />
      <header className="topbar polished-glass" id="trang-chu">
        <a className="brand" href="#trang-chu" onClick={goHome} aria-label="Quà Nhỏ Studio, trang chủ">
          <span className="brand-mark"><Gift size={30} /></span><span><strong>Quà Nhỏ Studio</strong></span>
        </a>
        <div className="header-actions">
          <button className="button primary create-button" data-crystal="blue" type="button" onClick={() => editTemplate(templates[0])}><Plus size={19} /><span>Tạo quà</span></button>
          <button className="icon-button round" type="button" aria-label="Thông báo" aria-expanded={menu === 'notices'} onClick={() => setMenu(menu === 'notices' ? null : 'notices')}><Bell size={21} /></button>
          <button className="icon-button round" type="button" aria-label="Hướng dẫn" aria-expanded={menu === 'help'} onClick={() => setMenu(menu === 'help' ? null : 'help')}><CircleHelp size={21} /></button>
          <button className="button profile" type="button" aria-label="Tùy chọn studio" aria-expanded={menu === 'profile'} onClick={() => setMenu(menu === 'profile' ? null : 'profile')}><span><UserRound size={21} /></span><ChevronDown size={18} /></button>
          {document.fullscreenEnabled && (
            <button type="button" className="icon-button round fullscreen-button" onClick={toggleFullScreen}
              aria-label={fullScreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
              title={fullScreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}>
              {fullScreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
          )}
          {fullScreenError && <p className="header-popover" role="status">Trình duyệt không thể bật chế độ toàn màn hình.</p>}
          {menu && <div className="header-popover">
            {menu === 'notices' && <><strong>Thông báo</strong><p>{drafts.length ? `Bạn có ${drafts.length} bản nháp trên thiết bị này.` : 'Bạn chưa có bản nháp nào.'}</p></>}
            {menu === 'help' && <><strong>Cách tạo quà</strong><p>Chọn mẫu, thêm ảnh và lời chúc, rồi lưu để xem trước.</p></>}
            {menu === 'profile' && <a href="#tuy-chon" onClick={openSettings}>Tùy chọn hiển thị</a>}
          </div>}
        </div>
      </header>

      <aside id="studio-sidebar" className="sidebar polished-glass" aria-label="Điều hướng studio">
        <nav>
          <a href="#trang-chu" onClick={goHome} className="nav-item" aria-current={!editing && section === 'home' ? 'location' : undefined}><House size={20} /> <span>Trang chủ</span></a>
          <button className="nav-item" type="button" aria-current={!editing && section === 'all' ? 'location' : undefined} onClick={() => openGallery('all')}><Image size={20} /><span>Thư viện</span></button>
          <button className="nav-item" type="button" aria-current={!editing && section === 'drafts' ? 'location' : undefined} onClick={() => openGallery('drafts')}><Folder size={20} /><span>Bản nháp</span>{drafts.length > 0 && <small className="draft-count">{drafts.length}</small>}</button>
          <button className="nav-item" type="button" aria-current={!editing && section === 'favorites' ? 'location' : undefined} onClick={() => openGallery('favorites')}><Heart size={20} /><span>Yêu thích</span></button>
          <a className="nav-item" href="#tuy-chon" onClick={openSettings} aria-current={!editing && section === 'settings' ? 'location' : undefined}><Settings size={20} /><span>Tùy chọn</span></a>
          <button className="nav-item template-menu-toggle" type="button"
            aria-expanded={templateMenuOpen} aria-controls="sidebar-templates"
            onClick={() => setTemplateMenuOpen(!templateMenuOpen)}>
            <Layers3 size={20} /><span>Bộ giao diện</span><ChevronDown size={16} className="template-menu-chevron" />
          </button>
        </nav>
        <nav id="sidebar-templates" className="sidebar-templates" aria-label="Mẫu quà" hidden={!templateMenuOpen}>
          {templates.map((template) => (
            <button className="nav-item" key={template.id} type="button"
              aria-current={editing?.id === template.id ? 'location' : undefined}
              onClick={() => editTemplate(template)}>
              {template.name}
            </button>
          ))}
          <a className="nav-item" href="/showcase">Xem bộ điều khiển kính</a>
        </nav>
      </aside>

      <div className="sidebar-resizer" role="separator" tabIndex={0} aria-label="Độ rộng thanh điều hướng"
        aria-orientation="vertical" aria-controls="studio-sidebar"
        aria-valuemin={minSidebar} aria-valuemax={maxSidebar} aria-valuenow={sidebarWidth}
        onPointerDown={startResize} onPointerMove={moveResize}
        onLostPointerCapture={() => { resizeStart.current = null; }}
        onKeyDown={resizeByKey} />

      <main ref={content} className="studio-main" tabIndex={0} aria-label="Nội dung Studio">
        {editing ? (
          <GiftEditor key={editing.id} template={editing} close={closeEditor} />
        ) : (
          <>
            <Glass className="studio-hero" optical edgeShift={5}>
              <div className="hero-copy">
                <h1>Tạo quà số từ mẫu</h1>
                <p>Thêm ảnh và lời chúc, rồi lưu để xem trước món quà.</p>
                <button className="button primary" type="button" onClick={() => openGallery('all')}>Chọn mẫu quà <ArrowDown size={18} /></button>
              </div>
              <CrystalGift />
            </Glass>
            <section id="thu-vien" className="library" aria-labelledby="library-title">
              <div className="library-heading"><div><h2 id="library-title" tabIndex={-1}>{galleryTitles[gallery]}</h2>{filter.trim() && <p>Kết quả cho “{filter.trim()}”</p>}</div>{(gallery !== 'all' || filter) && <button className="text-button" type="button" onClick={() => openGallery('all')}>Xem tất cả</button>}</div>
              <div className="library-tools">
                <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
                  <Search size={18} aria-hidden="true" />
                  <input aria-label="Tìm mẫu quà" value={filter} onChange={(event) => { setFilter(event.target.value); setSection('all'); }} placeholder="Tìm mẫu quà…" />
                  <button type="submit" aria-label="Xem kết quả tìm kiếm" onClick={() => document.getElementById('library-title')?.focus()}><ArrowRight size={18} /></button>
                </form>
                <div className="category-row" aria-label="Lọc theo dịp">
                  {templates.map((template) => (
                    <button key={template.id} type="button" className="button category"
                      aria-pressed={gallery === 'all' && filter === template.category}
                      onClick={() => { setSection('all'); setFilter(filter === template.category ? '' : template.category); }}>
                      {template.category}
                    </button>
                  ))}
                </div>
              </div>
              {visible.length > 0 ? <div className="template-grid">{visible.map((template) => (
                <article className="template-card" key={template.id}><TemplateArt id={template.id} /><div className="template-copy"><h3>{template.name}</h3><p>{template.description}</p><div className="template-actions"><button className="button outline" type="button" onClick={() => editTemplate(template)}>{gallery === 'drafts' ? 'Mở bản nháp' : 'Dùng mẫu'}</button><button className="icon-button favorite" aria-label={`Yêu thích ${template.name}`} aria-pressed={favorites.includes(template.id)} type="button" onClick={() => toggleFavorite(template.id)}><Heart size={20} fill={favorites.includes(template.id) ? 'currentColor' : 'none'} /></button></div></div></article>
              ))}</div> : <p className="empty-state">{gallery === 'drafts' ? (draftError ? 'Chưa đọc được bản nháp trên thiết bị này.' : 'Chưa có bản nháp. Hãy chọn mẫu để bắt đầu.') : gallery === 'favorites' ? 'Bấm trái tim ở mẫu bạn thích để lưu tại đây.' : 'Không tìm thấy mẫu có tên này.'}</p>}
            </section>
            <section id="tuy-chon" className="studio-settings" aria-labelledby="options-title">
              <h2 id="options-title">Tùy chọn hiển thị</h2>
              <label className="motion-option">
                <input type="checkbox" role="switch" checked={motion} onChange={(event) => { setMotion(event.target.checked); writePreference('motion', event.target.checked); }} />
                Hiệu ứng chuyển động
              </label>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
