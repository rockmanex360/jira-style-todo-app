import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
import { useState } from "react";
import type { Issue } from "../types/Issue";

interface TaskModalProps {
  onClose: () => void;
  onAddTask: React.SubmitEventHandler<HTMLFormElement>;
  isModalOpen: boolean;
}

export default function TaskModal({
  onAddTask,
  onClose,
  isModalOpen
}: TaskModalProps) {
  const [priority, setPriority] = useState<Issue["priority"]>("low");

  const handleChange = (event: SelectChangeEvent) => {
    setPriority(event.target.value as Issue["priority"]);
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    onAddTask(e);
    setPriority("low");
  }

  return (
    <Dialog open={isModalOpen} onClose={onClose}>
      <DialogTitle>Add New Issue/Task</DialogTitle>
      <DialogContent sx={{ width: 400 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            id="task-title"
            name="title"
            label="Task Title"
            variant="outlined"
            fullWidth
            sx={{ mt: "1rem", mb: "1rem" }}
            required
          />

          <TextField
            id="task-description"
            name="description"
            label="Task Description"
            multiline
            fullWidth
            rows={4}
            sx={{ mb: "1rem" }}
            required
          />

          <FormControl fullWidth sx={{ mb: "1rem" }}>
            <InputLabel id="priority-label">Priority</InputLabel>
            <Select
              labelId="priority-label"
              id="select-priority"
              value={priority}
              label="Priority"
              name="priority"
              onChange={handleChange}
            >
              <MenuItem value={"low"}>Low</MenuItem>
              <MenuItem value={"medium"}>Medium</MenuItem>
              <MenuItem value={"high"}>High</MenuItem>
            </Select>
          </FormControl>

          <Button variant="contained" type="submit">
            Add Issue
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
