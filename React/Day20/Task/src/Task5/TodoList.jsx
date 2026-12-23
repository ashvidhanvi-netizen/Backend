import React, { useState, useEffect, useRef } from 'react'

const TodoList = () => {

    const taskRef = useRef()

    const [tasks, setTasks] = useState([])

    const [editId, setEditId] = useState(null)

    const [loaded, setLoaded] = useState(false)


    useEffect(() => {

        const savedTasks = JSON.parse(localStorage.getItem("tasks"))

        if (savedTasks) {
            setTasks(savedTasks)
        }

        setLoaded(true)

        taskRef.current.focus()

    }, [])


    useEffect(() => {

        if (loaded) {

            localStorage.setItem("tasks", JSON.stringify(tasks))

        }

    }, [tasks, loaded])


    const addTask = () => {

        const taskName = taskRef.current.value.trim()

        if (taskName === "") {

            alert("Please enter a task")

            return

        }


        if (editId === null) {

            const newTask = {

                id: Date.now(),

                name: taskName,

                status: "Pending"

            }

            setTasks([...tasks, newTask])

        } else {

            const updatedTasks = tasks.map((task) => {

                if (task.id === editId) {

                    return {
                        ...task,
                        name: taskName
                    }

                }

                return task

            })

            setTasks(updatedTasks)

            setEditId(null)

        }


        taskRef.current.value = ""

        taskRef.current.focus()

    }


    const editTask = (id) => {

        const selectedTask = tasks.find((task) => task.id === id)

        taskRef.current.value = selectedTask.name

        setEditId(id)

        taskRef.current.focus()

    }


    
    const deleteTask = (id) => {

        const updatedTasks = tasks.filter((task) => task.id !== id)

        setTasks(updatedTasks)

        if (editId === id) {

            setEditId(null)

            taskRef.current.value = ""

        }

    }


    
    const changeStatus = (id) => {

        const updatedTasks = tasks.map((task) => {

            if (task.id === id) {

                return {

                    ...task,

                    status: task.status === "Pending" ? "Completed" : "Pending"

                }

            }

            return task

        })

        setTasks(updatedTasks)

    }


    const clearInput = () => {

        taskRef.current.value = ""

        setEditId(null)

        taskRef.current.focus()

    }


   
    const totalTasks = tasks.length

    const completedTasks = tasks.filter((task) => task.status === "Completed").length

    const pendingTasks = tasks.filter((task) => task.status === "Pending").length


    return (

        <div className="container">

            <h1>Todo List Application</h1>


           

            <div className="form">

                <input

                    type="text"

                    placeholder="Enter Your Task"

                    ref={taskRef}

                />


                <button onClick={addTask}>

                    {editId === null ? "Add Task" : "Update Task"}

                </button>


                <button onClick={clearInput}>

                    Clear

                </button>

            </div>


         

            <div className="task-count">

                <h3>Total Tasks: {totalTasks}</h3>

                <h3>Completed: {completedTasks}</h3>

                <h3>Pending: {pendingTasks}</h3>

            </div>


            

            <h2>My Tasks</h2>


            <table>

                <thead>

                    <tr>

                        <th>Task Name</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>


                <tbody>

                    {tasks.map((task) => (

                        <tr key={task.id}>

                            <td>{task.name}</td>

                            <td>{task.status}</td>

                            <td>

                                <button onClick={() => changeStatus(task.id)}>

                                    {task.status === "Pending" ? "Complete" : "Pending"}

                                </button>


                                <button onClick={() => editTask(task.id)}>

                                    Edit

                                </button>


                                <button onClick={() => deleteTask(task.id)}>

                                    Delete

                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>


            {tasks.length === 0 && (

                <h3>No Tasks Available</h3>

            )}

        </div>

    )

}

export default TodoList