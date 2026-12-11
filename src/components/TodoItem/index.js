import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = {
    isEditing: false,
    editedTitle: this.props.todoDetails.title,
  }

  onToggleCheckbox = () => {
    const {todoDetails, toggleCompleteTodo} = this.props
    toggleCompleteTodo(todoDetails.id)
  }

  onChangeEditInput = event => {
    this.setState({editedTitle: event.target.value})
  }

  onClickEditOrSave = () => {
    const {isEditing, editedTitle} = this.state
    const {todoDetails, updateTodoTitle} = this.props

    if (isEditing) {
      updateTodoTitle(todoDetails.id, editedTitle)
      this.setState({isEditing: false})
    } else {
      this.setState({
        isEditing: true,
        editedTitle: todoDetails.title,
      })
    }
  }

  onClickDelete = () => {
    const {todoDetails, deleteTodo} = this.props
    deleteTodo(todoDetails.id)
  }

  render() {
    const {todoDetails} = this.props
    const {id, title, isCompleted} = todoDetails
    const {isEditing, editedTitle} = this.state
    const checkboxId = `todo-checkbox-${id}`

    const titleClassName = isCompleted
      ? 'todo-title completed-todo'
      : 'todo-title'

    return (
      <li className="todo-item">
        <div className="todo-content">
          <input
            id={checkboxId}
            type="checkbox"
            checked={isCompleted}
            onChange={this.onToggleCheckbox}
            className="todo-checkbox"
          />
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={this.onChangeEditInput}
              className="edit-input"
            />
          ) : (
            <label htmlFor={checkboxId} className={titleClassName}>
              {title}
            </label>
          )}
        </div>
        <div className="todo-actions">
          <button
            type="button"
            className="edit-btn"
            onClick={this.onClickEditOrSave}
          >
            {isEditing ? 'Save' : 'Edit'}
          </button>
          <button
            type="button"
            className="delete-btn"
            onClick={this.onClickDelete}
          >
            Delete
          </button>
        </div>
      </li>
    )
  }
}

export default TodoItem