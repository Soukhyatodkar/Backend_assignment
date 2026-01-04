"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "../context/AuthContext"

interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  userId: number
  createdAt: string
  updatedAt: string
}

interface TaskItemProps {
  task: Task
  onTaskDeleted: (taskId: number) => void
  onTaskUpdated: (task: Task) => void
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onTaskDeleted, onTaskUpdated }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)
  const [editedDescription, setEditedDescription] = useState(task.description)
  const [isLoading, setIsLoading] = useState(false)
  const { token } = useAuth()

  const handleToggleComplete = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: task.title,
          description: task.description,
          completed: !task.completed,
        }),
      })

      if (response.ok) {
        const updatedTask = await response.json()
        onTaskUpdated(updatedTask)
      }
    } catch (error) {
      console.error("Failed to update task")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveEdit = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:8080/api/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: editedTitle,
          description: editedDescription,
          completed: task.completed,
        }),
      })

      if (response.ok) {
        const updatedTask = await response.json()
        onTaskUpdated(updatedTask)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Failed to update task")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        const response = await fetch(`http://localhost:8080/api/tasks/${task.id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          onTaskDeleted(task.id)
        }
      } catch (error) {
        console.error("Failed to delete task")
      }
    }
  }

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="edit-title"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="edit-description"
            rows={3}
          />
          <div className="task-actions">
            <button onClick={handleSaveEdit} disabled={isLoading}>
              Save
            </button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              disabled={isLoading}
              className="task-checkbox"
            />
            <div className="task-text">
              <h3>{task.title}</h3>
              {task.description && <p>{task.description}</p>}
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={handleDelete} className="delete-btn">
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskItem
