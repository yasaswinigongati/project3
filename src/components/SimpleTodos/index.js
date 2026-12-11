import {Component} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
    isCompleted: false,
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
    isCompleted: false,
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isCompleted: false,
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
    isCompleted: false,
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
    isCompleted: false,
  },
  {
    id: 6,
    title: 'Fix the production issue',
    isCompleted: false,
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
    isCompleted: false,
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
    isCompleted: false,
  },
]

const parseTodoInput = rawInput => {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return null
  }

  const parts = trimmed.split(/\s+/)
  const lastPart = parts[parts.length - 1]
  const parsedCount = Number(lastPart)

  if (
    parts.length > 1 &&
    /^\d+$/.test(lastPart) &&
    Number.isInteger(parsedCount) &&
    parsedCount > 0
  ) {
    const title = parts.slice(0, -1).join(' ')
    return {title, count: parsedCount}
  }

  return {title: trimmed, count: 1}
}

class SimpleTodo extends Component {
  state = {
    todosList: initialTodosList,
    todoInput: '',
    nextId: initialTodosList.length + 1,
  }

  onChangeTodoInput = event => {
    this.setState({todoInput: event.target.value})
  }

  onAddTodo = event => {
    event.preventDefault()
    const {todoInput, nextId} = this.state
    const parsed = parseTodoInput(todoInput)

    if (!parsed) {
      return
    }

    const {title, count} = parsed
    const newTodos = []

    for (let i = 0; i < count; i += 1) {
      newTodos.push({
        id: nextId + i,
        title,
        isCompleted: false,
      })
    }

    this.setState(prevState => ({
      todosList: [...prevState.todosList, ...newTodos],
      todoInput: '',
      nextId: prevState.nextId + count,
    }))
  }

  toggleCompleteTodo = id => {
    this.setState(prevState => ({
      todosList: prevState.todosList.map(eachTodo => {
        if (eachTodo.id === id) {
          return {...eachTodo, isCompleted: !eachTodo.isCompleted}
        }
        return eachTodo
      }),
    }))
  }

  updateTodoTitle = (id, updatedTitle) => {
    const trimmedTitle = updatedTitle.trim()
    if (!trimmedTitle) {
      return
    }

    this.setState(prevState => ({
      todosList: prevState.todosList.map(eachTodo => {
        if (eachTodo.id === id) {
          return {...eachTodo, title: trimmedTitle}
        }
        return eachTodo
      }),
    }))
  }

  deleteTodo = id => {
    this.setState(prevState => ({
      todosList: prevState.todosList.filter(eachTodo => eachTodo.id !== id),
    }))
  }

  render() {
    const {todosList, todoInput} = this.state

    return (
      <div className="bg-container">
        <div className="todos-card">
          <h1 className="heading">Simple Todos</h1>
          <form className="add-todo-form" onSubmit={this.onAddTodo}>
            <input
              type="text"
              value={todoInput}
              onChange={this.onChangeTodoInput}
              placeholder="Enter todo title or 'Title 3'"
              className="todo-input"
            />
            <button type="submit" className="add-btn">
              Add
            </button>
          </form>
          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                toggleCompleteTodo={this.toggleCompleteTodo}
                updateTodoTitle={this.updateTodoTitle}
                deleteTodo={this.deleteTodo}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodo