import { useQuery, useQueryClient } from 'react-query';
import { fetchNotes } from './fakeApi.js';

export default function NotesPanel() {
  const qc = useQueryClient();
  const { data, isFetching, isStale, dataUpdatedAt } = useQuery('notes', fetchNotes);

  return (
    <div style={{ fontFamily: 'system-ui', margin: '1rem' }}>
      <h1>React Query v3</h1>
      <p>
        fetching: {String(isFetching)} · stale: {String(isStale)} · hits on server:{' '}
        {data?.hits ?? '—'}
      </p>
      <ul>{data?.items?.map((t) => <li key={t}>{t}</li>)}</ul>
      <button type="button" onClick={() => qc.invalidateQueries('notes')}>
        invalidateQueries
      </button>
      <button type="button" onClick={() => qc.refetchQueries('notes')}>
        refetchQueries
      </button>
      <p style={{ fontSize: '0.85rem', color: '#555' }}>
        После первого ответа staleTime 5s — refetch в фоне не дергает сразу. invalidate сбрасывает
        и тянет снова. updatedAt: {dataUpdatedAt}
      </p>
    </div>
  );
}