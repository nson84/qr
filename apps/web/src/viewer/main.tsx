import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import { readDraft, type Draft } from '../shared/drafts';
import { readPreference } from '../shared/preferences';
import { templates } from '../templates/catalog';
import { TemplateArt } from '../templates/TemplateArt';
import '../shared/base.css';
import '../shared/glass/glass.css';
import '../templates/art.css';
import './viewer.css';

function Viewer() {
  const templateId = new URLSearchParams(window.location.search).get('draft');
  const template = templates.find(({ id }) => id === templateId);
  const [draft, setDraft] = useState<Draft>();
  const [photo, setPhoto] = useState<string>();
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'error'>(template ? 'loading' : 'missing');
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!template) return;
    let active = true;
    readDraft(template.id).then((result) => {
      if (!active) return;
      setDraft(result);
      setStatus(result ? 'ready' : 'missing');
    }).catch(() => { if (active) setStatus('error'); });
    return () => { active = false; };
  }, [template]);

  useEffect(() => {
    if (!draft?.photo) return;
    const url = URL.createObjectURL(draft.photo);
    setPhoto(url);
    return () => URL.revokeObjectURL(url);
  }, [draft]);

  return (
    <main className="viewer cat-background" data-motion={readPreference('motion', true)}>
      <article className="gift-card">
        {template && status === 'ready' && <TemplateArt id={template.id} />}
        <div className="gift-copy">
          {status === 'loading' && <h1 role="status">Đang mở bản xem trước…</h1>}
          {status === 'missing' && <><h1>Chưa có bản xem trước</h1><p>Hãy chọn mẫu và lưu bản nháp trong studio.</p></>}
          {status === 'error' && <h1>Chưa đọc được bản nháp</h1>}
          {status === 'ready' && !opened && <><h1>{draft?.recipient ? `Gửi ${draft.recipient}` : 'Một món quà dành cho bạn'}</h1><button type="button" className="button primary" onClick={() => setOpened(true)}>Mở quà</button></>}
          {status === 'ready' && opened && <div className="gift-reveal" aria-live="polite"><h1>{draft?.recipient || 'Gửi bạn'}</h1>{photo && <img src={photo} alt="Ảnh kỷ niệm" />}<p>{draft?.message.trim() || 'Chúc bạn có một ngày thật vui!'}</p></div>}
          <a className="return-link" href="/">Về studio</a>
        </div>
      </article>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<Viewer />);
