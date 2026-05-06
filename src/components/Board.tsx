import type { Issue } from '../types/Issue'
import Box from '@mui/material/Box'
import BoardColumn from './BoardColumn'
import './Board.css'
import { useMemo } from 'react';

interface BoardProps {
  issues: Issue[];
  onMoveIssue: (id: Issue["id"], newStatus: Issue["status"], targetIndex: number) => void;
}

const columns: { title: string; status: Issue['status']; color: string }[] = [
  { title: 'To Do', status: 'todo', color: '#0052CC' },
  { title: 'In Progress', status: 'in-progress', color: '#FF8B00' },
  { title: 'Done', status: 'done', color: '#36B37E' },
]

export default function Board({ issues, onMoveIssue }: BoardProps) {
  const issuesByStatus = useMemo<Record<Issue['status'], Issue[]>>(() => {
    const grouped: Record<Issue['status'], Issue[]> = {
      'todo': [],
      'in-progress': [],
      'done': [],
    };

    issues.forEach(issue => {
      grouped[issue.status].push(issue);
    });

    return grouped;
  }, [issues])
  
  return (
    <Box className="board">
      {columns.map((col) => (
        <BoardColumn
          key={col.status}
          title={col.title}
          issues={issuesByStatus[col.status]}
          status={col.status}
          color={col.color}
          onMoveIssue={onMoveIssue}
        />
      ))}
    </Box>
  )
}
