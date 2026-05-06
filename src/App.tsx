import Layout from "./components/Layout";
import BoardHeader from "./components/BoardHeader";
import Board from "./components/Board";
import { mockIssues } from "./data/mockData";
import { useState } from "react";
import type { Issue } from "./types/Issue";
import TaskModal from "./components/TaskModal";

function App() {
  const [issues, setIssues] = useState(mockIssues);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onAdd = (newIssue: Issue) => {
    setIssues((prev) => [...prev, newIssue]);
  };

  const onAddTask: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const id = `JIR-${issues.length + 1}`;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const priority = formData.get("priority") as Issue["priority"];

    onAdd({
      id: id,
      title,
      description,
      status: "todo",
      priority,
      creationDate: new Date().toISOString(),
    });
    e.currentTarget.reset();
    onModalClose();
  };

  const onMoveIssue = (
    id: Issue["id"],
    newStatus: Issue["status"],
    targetIndex: number,
  ) => {
    setIssues((prev) => {
      const issueToMove = prev.find((i) => i.id === id);
      if (!issueToMove) return prev;

      const filteredIssues = prev.filter((i) => i.id !== id);

      const updatedIssue = { ...issueToMove, status: newStatus };

      filteredIssues.splice(targetIndex, 0, updatedIssue);

      return filteredIssues;
    });
  };

  const onModalOpen = () => {
    setIsModalOpen(true);
  };

  const onModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <Layout>
      <BoardHeader
        onModalOpen={onModalOpen}
      />
      <Board
        issues={issues}
        onMoveIssue={onMoveIssue}
      />
      <TaskModal
        onAddTask={onAddTask}
        onClose={onModalClose}
        isModalOpen={isModalOpen}
      />
    </Layout>
  );
}

export default App;
