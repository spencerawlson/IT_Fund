// Admin "Classes" tab: sell a class to a school (backend/school.py) — seats,
// an end date and one join link that the teacher shares with students.
import React, { useState } from 'react';
import { Button } from '@/components/ui-glass/Button';
import { Card, CardHeader } from '@/components/ui-glass/Card';

const INPUT = 'mt-1 h-11 w-full rounded-control border border-black/10 bg-white px-3 text-body text-ink-1 outline-none focus:border-violet-700/40';

/** Access runs to the end of the chosen day where the admin is. */
export const endOfDay = (day) => new Date(`${day}T23:59:59`).toISOString();
const localDay = (iso) => new Date(iso).toLocaleDateString('en-CA'); // YYYY-MM-DD, what a date input needs

function Field({ label, ...props }) {
  return (
    <label className="block text-small font-semibold text-ink-1">
      {label}
      <input required className={INPUT} {...props} />
    </label>
  );
}

/** Create form, and the edit form of an existing class (`item`). */
export function ClassForm({ item, onSubmit, submitLabel }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    setError('');
    try {
      await onSubmit({
        ...(item ? {} : { school_name: f.get('school_name'), class_name: f.get('class_name') }),
        seats: Number(f.get('seats')),
        ends_at: endOfDay(f.get('ends_on')),
        ai_enabled: f.get('ai_enabled') === 'on',
        voice_enabled: f.get('voice_enabled') === 'on',
        teacher_email: f.get('teacher_email'),
      });
      if (!item) form.reset();
    } catch (err) {
      setError(typeof err.detail === 'string' ? err.detail : 'Could not save this class. Check the fields and try again.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <form className="mt-4 space-y-3" onSubmit={submit}>
      {!item && <Field label="School" name="school_name" maxLength={120} />}
      {!item && <Field label="Class" name="class_name" maxLength={120} placeholder="e.g. AEC Cybersécurité, winter 2027" />}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Seats" name="seats" type="number" min={1} max={1000} defaultValue={item?.seats} />
        <Field label="Last day of access" name="ends_on" type="date" defaultValue={item && localDay(item.ends_at)} />
      </div>
      <Field label="Teacher’s email (the one they sign in with; optional)" name="teacher_email" type="email" required={false} maxLength={320} defaultValue={item?.teacher_email} />
      <label className="flex items-center gap-2 text-small text-ink-1">
        <input type="checkbox" name="ai_enabled" defaultChecked={item?.ai_enabled} className="h-5 w-5" />
        AI tutor on (OpenAI; only if the school approved it)
      </label>
      <label className="flex items-center gap-2 text-small text-ink-1">
        <input type="checkbox" name="voice_enabled" defaultChecked={item?.voice_enabled} className="h-5 w-5" />
        Voices on (ElevenLabs and OpenAI; only if the school approved them)
      </label>
      {error && <p role="alert" className="text-small font-semibold text-red-700">{error}</p>}
      <Button type="submit" size="sm" loading={busy}>{submitLabel}</Button>
    </form>
  );
}

function ClassCard({ item, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const link = `${window.location.origin}/join/${item.join_code}`;
  return (
    <Card level={1}>
      <CardHeader
        title={`${item.school_name} · ${item.class_name}`}
        description={`${item.seats_used} of ${item.seats} seats used · ${item.ended ? 'Ended' : 'Access until'} ${localDay(item.ends_at)} · AI tutor ${item.ai_enabled ? 'on' : 'off'} · Voices ${item.voice_enabled ? 'on' : 'off'}`}
      />
      <label className="mt-3 block text-small font-semibold text-ink-1">
        Join link
        <input readOnly value={link} onFocus={(e) => e.target.select()} className={INPUT} />
      </label>
      <p className="mt-3 text-small text-ink-2">
        {item.teacher_email
          ? `Teacher: ${item.teacher_email}. They sign in with this email at ${window.location.origin}/teach to see their students.`
          : 'No teacher yet. Add their email with Edit so they can see their students.'}
      </p>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" size="sm" onClick={() => navigator.clipboard.writeText(link)}>Copy link</Button>
        <Button variant="ghost" size="sm" onClick={() => setEditing((v) => !v)}>{editing ? 'Close' : 'Edit'}</Button>
      </div>
      {editing && (
        <ClassForm
          item={item}
          submitLabel="Save"
          onSubmit={async (changes) => {
            if (!item.ended && new Date(changes.ends_at) <= new Date()
              && !window.confirm('This date has passed, so the class will close now and can’t be reopened. Close it?')) return;
            await onUpdate(item.id, changes);
            setEditing(false);
          }}
        />
      )}
    </Card>
  );
}

export function ClassesView({ data, onCreate, onUpdate }) {
  return (
    <div className="space-y-3">
      <Card level={1}>
        <CardHeader
          title="New school class"
          description="Creates a join link to send to the teacher. Students sign in and join by themselves until the seats run out, and access ends by itself after the last day."
        />
        <ClassForm onSubmit={onCreate} submitLabel="Create class" />
      </Card>
      {!data && <p className="text-body text-ink-2">Loading…</p>}
      {data?.items.map((c) => <ClassCard key={c.id} item={c} onUpdate={onUpdate} />)}
    </div>
  );
}
