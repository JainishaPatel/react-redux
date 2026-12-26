import { useSelector, useDispatch } from "react-redux";
import { MdDeleteForever } from "react-icons/md";
import { useEffect, useState } from "react";
import { addTask, deleteTask, fetchTask } from "../store";

export const Todo = () => {
    const [task, setTask] = useState("");
    const tasks = useSelector((state) => state.tasks);
    const dispatch = useDispatch();

    const key = "To-Do";

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(tasks));
    }, [tasks]);

    const handleFormSubmit = (event) => {
        event.preventDefault();
        dispatch(addTask(task));
        return setTask("");
    };

    const handleTaskDelete = (index) => {
        dispatch(deleteTask(index));
    };

    const handleFetchTasks = () => {
        dispatch(fetchTask());
    };

    return (
        <div className="todo-container">
            <h1>To-Do List</h1>
            <form onSubmit={handleFormSubmit} className="todo-form">
                <input
                    type="text"
                    id="input-box"
                    name="task"
                    placeholder="Add new task"
                    value={task}
                    onChange={(event) => setTask(event.target.value)}
                />
                <button>Add Task</button>
            </form>

            <button onClick={handleFetchTasks} className="fetch-btn">
                Fetch Task
            </button>

            <ul className="todo-list">
                {tasks.map((curTask, index) => {
                    return (
                        <li key={index}>
                            <p>{curTask}</p>
                            <MdDeleteForever
                                onClick={() => handleTaskDelete(index)}
                                className="delete-icon"
                            />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};
