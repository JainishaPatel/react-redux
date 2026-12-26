/* eslint-disable no-case-declarations */
import { applyMiddleware, createStore } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";

const key = "To-Do";
const tasks = JSON.parse(localStorage.getItem(key));
const initialState = {
    tasks: tasks || [],
};

const ADD_TASK = "task/add";
const DELETE_TASK = "task/delete";
const FETCH_TASK = "task/fetch";

const taskReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TASK:
            return { ...state, tasks: [...state.tasks, action.payload] };

        case DELETE_TASK:
            const updatedTask = state.tasks.filter((currTask, index) => {
                return index !== action.payload;
            });
            return { ...state, tasks: updatedTask };

        case FETCH_TASK:
            return { ...state, tasks: [...state.tasks, ...action.payload] };

        default:
            return state;
    }
};

export const store = createStore(
    taskReducer,
    composeWithDevTools(applyMiddleware(thunk)),
);
// console.log(store);
console.log("initialState: ", store.getState());

// action creator
export const addTask = (data) => {
    return { type: ADD_TASK, payload: data };
};

// action creator
export const deleteTask = (data) => {
    return { type: DELETE_TASK, payload: data };
};

export const fetchTask = () => {
    return async (dispatch) => {
        try {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=3",
            );
            const data = await res.json();
            console.log(data); // data = array of an objects

            dispatch({
                type: FETCH_TASK,
                payload: data.map((curObj) => curObj.title),
            });
        } catch (error) {
            console.log(error);
        }
    };
};

// store.dispatch(addTask("Buy Mango"));
// store.dispatch(addTask("Buy Apple"));
// store.dispatch(addTask("Buy Banana"));
// store.dispatch(addTask("Buy Cherry"));
// console.log("updatedState: ", store.getState());

// store.dispatch(deleteTask(1));
// console.log("deletedState: ", store.getState());
