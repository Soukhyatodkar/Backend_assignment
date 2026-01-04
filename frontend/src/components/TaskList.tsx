import type React from "react"
import TaskItem from "./TaskItem"

interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  userId: number
  createdAt: string
  updatedAt: string
}

interface TaskListProps {
  tasks: Task[]
  onTaskDeleted: (taskId: number) => void
  onTaskUpdated: (task: Task) => void
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskDeleted, onTaskUpdated }) => {
  if (tasks.length === 0) {
    return <div className="no-tasks">No tasks yet. Create one to get started!</div>
  }

  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      <div className="tasks-grid">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onTaskDeleted={onTaskDeleted} onTaskUpdated={onTaskUpdated} />
        ))}
      </div>
    </div>
  )
}

export default TaskList
