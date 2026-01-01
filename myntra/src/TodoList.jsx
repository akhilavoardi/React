import { useState } from "react"

function TodoList() {
    const [input, setInput] = useState('')
    const [tasks, setUpTasks] = useState(['Task 1', 'Task 2', 'Task 3'])

    function getInputValue(e) {
        setInput(e.target.value)
    }

    function onSubmit(e) {
        // alert('Hello');
        e.preventDefault()
        const myTasks = tasks
        myTasks.push(input)

        setUpTasks(myTasks)
    }
    return <>
        <form onSubmit={onSubmit}>
            <input type="text" onChange={getInputValue} />
            <input type="submit" value="Submit" />
        </form>
        <ul>
            {tasks.map((task) => {
                return <li>{task}</li>
            })}
        </ul>
    </>
}


export default TodoList