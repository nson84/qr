import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ImagePlus } from 'lucide-react';
import { readDraft, saveDraft, type Draft } from '../shared/drafts';
import type { Template } from '../templates/catalog';
import { TemplateArt } from '../templates/TemplateArt';

export function GiftEditor({ template, close }: { template: Template; close: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState<Draft>({ id: template.id, recipient: '', message: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string>();

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    let active = true;
    readDraft(template.id).then((saved) => {
      if (active && saved) setDraft(saved);
    }).catch(() => {
      if (active) setError('Chưa đọc được bản nháp trên thiết bị này.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [template.id]);

  useEffect(() => {
    if (!draft.photo) {
      setPhotoPreview(undefined);
      return;
    }
    const url = URL.createObjectURL(draft.photo);
    setPhotoPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [draft.photo]);

  async function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await saveDraft(draft);
      window.location.assign(`/viewer.html?draft=${template.id}`);
    } catch {
      setError('Chưa lưu được bản nháp. Hãy thử lại hoặc chọn ảnh nhỏ hơn.');
      setSaving(false);
    }
  }

  return (
    <section className="gift-editor" aria-labelledby="editor-title">
      <button type="button" className="button ghost editor-back" disabled={saving} onClick={close}>
        <ArrowLeft size={18} /> Quay lại
      </button>
      <h1 ref={title} id="editor-title" tabIndex={-1}>{template.name}</h1>
      <div className="editor-layout">
        <section className="editor-preview" aria-labelledby="editor-preview-title">
          <h2 id="editor-preview-title">Xem mẫu</h2>
          <TemplateArt id={template.id} />
          <div className="editor-preview-copy">
            <h3>{draft.recipient.trim() || template.name}</h3>
            <p>{draft.message.trim() || template.description}</p>
            {photoPreview && <img className="editor-photo" src={photoPreview} alt="Ảnh kỷ niệm đã chọn" />}
          </div>
        </section>
        <form className="editor-controls" onSubmit={preview} aria-labelledby="editor-controls-title">
          <h2 id="editor-controls-title">Chỉnh mẫu</h2>
          <fieldset disabled={loading || saving}>
            <label>Tên người nhận<input value={draft.recipient} maxLength={60} onChange={(event) => setDraft({ ...draft, recipient: event.target.value })} placeholder="Ví dụ: Minh Anh" /></label>
            <label>Lời chúc<textarea value={draft.message} maxLength={400} rows={4} onChange={(event) => setDraft({ ...draft, message: event.target.value })} placeholder="Viết vài lời bạn muốn gửi…" /></label>
            <label className="file-label"><ImagePlus size={20} /> Ảnh kỷ niệm <input type="file" accept="image/*" onChange={(event) => { const photo = event.target.files?.[0]; if (photo) setDraft({ ...draft, photo }); }} /></label>
            {draft.photo && <p className="file-name">{draft.photo.name} <button type="button" className="text-button" onClick={() => setDraft({ ...draft, photo: undefined })}>Bỏ ảnh</button></p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button primary" type="submit">{loading ? 'Đang tải…' : saving ? 'Đang lưu…' : 'Lưu và xem trước'}</button>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
