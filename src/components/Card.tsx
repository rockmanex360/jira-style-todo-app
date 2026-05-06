import type { Issue } from "../types/Issue";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import "./Card.css";

interface CardProps {
  issue: Issue;
}

const priorityColor: Record<string, string> = {
  high: "#DE350B",
  medium: "#FF8B00",
  low: "#0065FF",
};

export default function Card({ issue }: CardProps) {
  const borderColor = priorityColor[issue.priority];

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text/plain", issue.id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <Box
      className="card"
      sx={{ borderLeft: `4px solid ${borderColor}` }}
      onDragStart={handleDragStart}
      draggable
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
        <Typography className="card-id">{issue.id}</Typography>
      </Box>

      <Typography className="card-title" variant="body2">
        {issue.title}
      </Typography>

      <Typography className="card-description">{issue.description}</Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          flexWrap: "wrap",
          mt: 1,
        }}
      >
        {issue.creationDate && (
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 0.3 }}
            className="card-due-date"
          >
            <CalendarTodayIcon sx={{ fontSize: 11 }} />
            <Typography variant="caption">
              {new Date(issue.creationDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
