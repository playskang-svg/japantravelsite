import { ExternalLink } from 'lucide-react';
import type { Source } from '@/lib/travel-data';

export function SourceLink({ source }: { source: Source }) {
  return (
    <a className="source-link" href={source.url} target="_blank" rel="noopener noreferrer">
      <span>
        <strong>{source.label}</strong>
        <small>확인일 {source.checkedAt}</small>
      </span>
      <ExternalLink size={15} aria-hidden="true" />
    </a>
  );
}
