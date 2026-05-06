import type { Issue } from "../types/Issue";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "./Card";
import "./BoardColumn.css";

interface BoardColumnProps {
  title: string;
  issues: Issue[];
  color: string;
  status: Issue["status"];
  onMoveIssue: (id: Issue["id"], newStatus: Issue["status"], targetIndex: number) => void;
}

export default function BoardColumn({
  title,
  issues,
  color,
  status,
  onMoveIssue,
}: BoardColumnProps) {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const issueId = e.dataTransfer.getData("text/plain");
    onMoveIssue(issueId, status, issues.length);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <Box className="board-column">
      <Box className="board-column-header">
        <Box className="board-column-header-left">
          <Box className="board-column-dot" sx={{ backgroundColor: color }} />
          <Typography className="board-column-title">{title}</Typography>
          <Box className="board-column-count">{issues.length}</Box>
        </Box>
      </Box>

      <Box
        className="board-column-content"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {issues.map((issue) => (
          <Card key={issue.id} issue={issue} />
        ))}
        {issues.length === 0 && (
          <Typography className="board-column-empty">No issues</Typography>
        )}
      </Box>
    </Box>
  );
}
