import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { readDraft, saveDraft, type Draft } from '../shared/drafts';
import type { Template } from '../templates/catalog';

export function GiftEditor({ template, close }: { template: Template; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Draft>({ id: template.id, recipient: '', message: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dialog.current?.showModal();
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
    <dialog ref={dialog} className="editor-dialog" onClose={close} aria-labelledby="editor-title">
      <button type="button" className="icon-button close-button" onClick={() => dialog.current?.close()} aria-label="Đóng"><X size={20} /></button>
      <h2 id="editor-title">{template.name}</h2>
      <form onSubmit={preview}>
        <fieldset disabled={loading || saving}>
          <label>Tên người nhận<input value={draft.recipient} maxLength={60} onChange={(event) => setDraft({ ...draft, recipient: event.target.value })} placeholder="Ví dụ: Minh Anh" /></label>
          <label>Lời chúc<textarea value={draft.message} maxLength={400} rows={4} onChange={(event) => setDraft({ ...draft, message: event.target.value })} placeholder="Viết vài lời bạn muốn gửi…" /></label>
          <label className="file-label"><ImagePlus size={20} /> Ảnh kỷ niệm <input type="file" accept="image/*" onChange={(event) => { const photo = event.target.files?.[0]; if (photo) setDraft({ ...draft, photo }); }} /></label>
          {draft.photo && <p className="file-name">{draft.photo.name} <button type="button" className="text-button" onClick={() => setDraft({ ...draft, photo: undefined })}>Bỏ ảnh</button></p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button primary" type="submit">{loading ? 'Đang tải…' : saving ? 'Đang lưu…' : 'Lưu và xem trước'}</button>
        </fieldset>
      </form>
    </dialog>
  );
}
