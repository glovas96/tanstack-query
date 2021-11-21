import React from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import NotesPanel from './NotesPanel.jsx';

const client = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 5000, retry: false },
  },
});

ReactDOM.render(
  <QueryClientProvider client={client}>
    <NotesPanel />
  </QueryClientProvider>,
  document.getElementById('root')
);