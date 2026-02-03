import { ProjectStatus } from '@/lib/types';
import { getStatusLabel, getStatusColor } from '@/lib/utils';

interface StatusBadgeProps {
  status: ProjectStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
      {getStatusLabel(status)}
    </span>
  );
}