import { useEffect, useState } from 'react';
import { ArrowDown, Bell, ChevronDown, CircleHelp, Clock3, Compass, Folder, Heart, House, Image, Plus, Search, Settings, Sparkles } from 'lucide-react';
import { GiftEditor } from '../editor/GiftEditor';
import { readDraft, type Draft } from '../shared/drafts';
import { Paw } from '../shared/Paw';
import { readPreference, writePreference } from '../shared/preferences';
import { templates, type Template } from '../templates/catalog';
import { TemplateArt } from '../templates/TemplateArt';

type Gallery = 'all' | 'drafts' | 'favorites';

const galleryTitles = { all: 'Thư viện mẫu', drafts: 'Bản nháp của bạn', favorites: 'Mẫu yêu thích' };

function searchable(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Mark}/gu, '').replaceAll('đ', 'd');
}

export function App() {
  const [editing, setEditing] = useState<Template>();
  const [gallery, setGallery] = useState<Gallery>('all');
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

  function openGallery(mode: Gallery) {
    setGallery(mode);
    setFilter('');
    document.getElementById('thu-vien')?.scrollIntoView({ block: 'start' });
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
    <div className="studio" data-motion={motion}>
      <header className="topbar" id="trang-chu">
        <div className="header-wave" aria-hidden="true" />
        <div className="header-trail" aria-hidden="true"><Paw /><Paw /><Paw /></div>
        <a className="brand" href="#trang-chu" aria-label="Quà Nhỏ Studio, trang chủ">
          <span className="brand-mark"><Paw /></span><span><strong>Quà Nhỏ Studio</strong><small>Tạo quà số theo cách của bạn</small></span>
        </a>
        <div className="header-actions">
          <button className="icon-button round" type="button" aria-label="Thông báo" aria-expanded={menu === 'notices'} onClick={() => setMenu(menu === 'notices' ? null : 'notices')}><Bell size={21} /></button>
          <button className="icon-button round" type="button" aria-label="Hướng dẫn" aria-expanded={menu === 'help'} onClick={() => setMenu(menu === 'help' ? null : 'help')}><CircleHelp size={21} /></button>
          <button className="profile" type="button" aria-label="Tùy chọn studio" aria-expanded={menu === 'profile'} onClick={() => setMenu(menu === 'profile' ? null : 'profile')}><span><Paw /></span><ChevronDown size={18} /></button>
          {menu && <div className="header-popover">
            {menu === 'notices' && <><strong>Thông báo</strong><p>{drafts.length ? `Bạn có ${drafts.length} bản nháp trên thiết bị này.` : 'Bạn chưa có bản nháp nào.'}</p></>}
            {menu === 'help' && <><strong>Cách tạo quà</strong><p>Chọn mẫu, thêm ảnh và lời chúc, rồi lưu để xem trước.</p></>}
            {menu === 'profile' && <a href="#tuy-chon" onClick={() => setMenu(null)}>Tùy chọn hiển thị</a>}
          </div>}
        </div>
      </header>

      <aside className="sidebar" aria-label="Điều hướng studio">
        <nav>
          <a href="#trang-chu" className="nav-item nav-home"><House size={20} /> <span>Trang chủ</span><Paw /></a>
          <button className="nav-item" type="button" onClick={() => openGallery('drafts')}><Folder size={20} /><span>Bản nháp</span></button>
          <button className="nav-item" type="button" onClick={() => openGallery('all')}><Image size={20} /><span>Thư viện</span></button>
          <button className="nav-item" type="button" onClick={() => openGallery('favorites')}><Heart size={20} /><span>Yêu thích</span></button>
          <a className="nav-item" href="#tuy-chon"><Settings size={20} /><span>Tùy chọn</span></a>
        </nav>
        <div className="sidebar-art" aria-hidden="true"><Paw /><span /><span /></div>
      </aside>

      <main className="studio-main">
        <div className="page-heading"><Paw /><div><h1>Góc sáng tạo</h1><p>Chọn mẫu và tạo món quà mang dấu ấn của bạn.</p></div></div>

        <section aria-labelledby="actions-heading" className="quick-section">
          <h2 id="actions-heading">Thao tác nhanh</h2>
          <div className="quick-actions">
            <button className="button primary" type="button" onClick={() => setEditing(templates[0])}><Paw /> Bắt đầu</button>
            <button className="button outline" type="button" onClick={() => openGallery('all')}><Compass size={19} /> Khám phá</button>
            <button className="button mint" type="button" onClick={() => setEditing(templates[0])}><Plus size={20} /> Tạo quà</button>
            <button className="button cream" type="button" onClick={() => openGallery('favorites')}><Heart size={18} /> Yêu thích</button>
            <a className="button quiet" href="#tuy-chon">Tùy chọn <ChevronDown size={18} /></a>
          </div>
        </section>

        <div className="dashboard-grid">
          <section aria-labelledby="search-title"><h2 id="search-title">Tìm mẫu quà</h2>
            <form className="search" onSubmit={(event) => { event.preventDefault(); document.getElementById('thu-vien')?.scrollIntoView(); }}>
              <Search size={20} /><input aria-labelledby="search-title" value={filter} onChange={(event) => { setFilter(event.target.value); setGallery('all'); }} placeholder="Nhập tên mẫu…" /><button type="submit" aria-label="Xem kết quả tìm kiếm"><Paw /></button>
            </form>
          </section>
          <section aria-labelledby="options-title" id="tuy-chon"><h2 id="options-title">Tùy chọn hiển thị</h2>
            <label className="motion-option"><input type="checkbox" role="switch" checked={motion} onChange={(event) => { setMotion(event.target.checked); writePreference('motion', event.target.checked); }} /><span className="toggle-track"><Paw /></span><span>Hiệu ứng chuyển động</span></label>
          </section>
          <section aria-labelledby="drafts-title"><h2 id="drafts-title">Dự án của tôi</h2>
            <button className="draft-tile" onClick={() => openGallery('drafts')} type="button"><span className="folder-icon"><Folder size={34} fill="currentColor" /></span><span><strong>Bản nháp của tôi</strong><small>{draftError ? 'Chưa đọc được bản nháp' : `${drafts.length} bản nháp trên thiết bị này`}</small></span><Clock3 className="draft-clock" size={17} /></button>
          </section>
          <section aria-labelledby="categories-title"><h2 id="categories-title">Chọn theo dịp</h2>
            <div className="category-row">{templates.map((template) => <button key={template.id} type="button" className={`category category-${template.id}`} onClick={() => { setGallery('all'); setFilter(template.category); document.getElementById('thu-vien')?.scrollIntoView(); }}><span aria-hidden="true">{template.id === 'galaxy' ? '✦' : template.id === 'birthday' ? '✿' : '♥'}</span>{template.category}</button>)}</div>
          </section>
        </div>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-waves" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-trail" aria-hidden="true"><Paw /><Paw /><Paw /><Paw /></div>
          <div className="hero-emblem" aria-hidden="true"><span className="glint one">✦</span><span className="glint two">✧</span><span className="glint three">✦</span><Paw /></div>
          <div className="hero-copy"><h2 id="hero-title">Một món quà thật xinh! <Paw /></h2><p>Gửi ảnh kỷ niệm và lời chúc theo cách của riêng bạn.</p><button className="button primary" type="button" onClick={() => openGallery('all')}><Paw /> Chọn mẫu quà <ArrowDown size={18} /></button></div>
        </section>

        <section id="thu-vien" className="library" aria-labelledby="library-title">
          <div className="library-heading"><div><h2 id="library-title"><Sparkles size={23} /> {galleryTitles[gallery]}</h2>{filter.trim() && <p>Kết quả cho “{filter.trim()}”</p>}</div>{(gallery !== 'all' || filter) && <button className="text-button" type="button" onClick={() => openGallery('all')}>Xem tất cả</button>}</div>
          {visible.length > 0 ? <div className="template-grid">{visible.map((template) => (
            <article className="template-card" key={template.id}><TemplateArt id={template.id} /><div className="template-copy"><h3>{template.name}</h3><p>{template.description}</p><div className="template-actions"><button className="button outline" type="button" onClick={() => setEditing(template)}>{gallery === 'drafts' ? 'Mở bản nháp' : 'Dùng mẫu'}</button><button className="icon-button favorite" aria-label={`Yêu thích ${template.name}`} aria-pressed={favorites.includes(template.id)} type="button" onClick={() => toggleFavorite(template.id)}><Heart size={20} fill={favorites.includes(template.id) ? 'currentColor' : 'none'} /></button></div></div></article>
          ))}</div> : <p className="empty-state">{gallery === 'drafts' ? (draftError ? 'Chưa đọc được bản nháp trên thiết bị này.' : 'Chưa có bản nháp. Hãy chọn mẫu để bắt đầu.') : gallery === 'favorites' ? 'Bấm trái tim ở mẫu bạn thích để lưu tại đây.' : 'Không tìm thấy mẫu có tên này.'}</p>}
        </section>
      </main>
      {editing && <GiftEditor key={editing.id} template={editing} close={() => setEditing(undefined)} />}
    </div>
  );
}
