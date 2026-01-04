"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"
import "../styles/dashboard.css"

interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  userId: number
  createdAt: string
  updatedAt: string
}

const DashboardPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user, token, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/tasks/my-tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setTasks(data)
      }
    } catch (error) {
      console.error("Failed to fetch tasks")
    } finally {
      setIsLoading(false)
    }
  }

  const handleTaskAdded = (newTask: Task) => {
    setTasks([newTask, ...tasks])
  }

  const handleTaskDeleted = (taskId: number) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const handleAdminAccess = () => {
    if (user?.role === "ADMIN") {
      navigate("/admin")
    }
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Task Manager</h1>
          <div className="user-info">
            <span>
              {user?.firstName} {user?.lastName}
            </span>
            {user?.role === "ADMIN" && (
              <button onClick={handleAdminAccess} className="admin-btn">
                Admin Panel
              </button>
            )}
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <TaskForm onTaskAdded={handleTaskAdded} />

        {isLoading ? (
          <div>Loading tasks...</div>
        ) : (
          <TaskList tasks={tasks} onTaskDeleted={handleTaskDeleted} onTaskUpdated={handleTaskUpdated} />
        )}
      </main>
    </div>
  )
}

export default DashboardPage
