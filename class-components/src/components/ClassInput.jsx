import { Component } from 'react';

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: ['Just some demo tasks', 'As an example'],
      inputVal: '',
      editingIndex: null,
      editInputVal: '',
    };

    this.handleEditInputChange = this.handleEditInputChange.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEditStart = this.handleEditStart.bind(this);
    this.handleEditSave = this.handleEditSave.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      todos: state.todos.concat(state.inputVal),
      inputVal: '',
    }));
  }

  handleEditInputChange(e) {
    this.setState({ editInputVal: e.target.value });
  }

  handleDelete(indexToRemove) {
    this.setState((state) => ({
      todos: state.todos.filter((_, index) => index !== indexToRemove),
      inputVal: '',
    }));
  }

  handleEditStart(index, currentTodo) {
    this.setState({
      editingIndex: index,
      editInputVal: currentTodo,
    });
  }

  handleEditSave(indexToUpdate) {
    if (!this.state.editInputVal.trim()) return;

    this.setState((state) => ({
      todos: state.todos.map((todo, index) =>
        index === indexToUpdate ? state.editInputVal : todo,
      ),
      editingIndex: null,
      editInputVal: '',
    }));
  }

  render() {
    return (
      <section>
        <h3>{this.props.name}</h3>

         {/* Always visible form to add new tasks */}
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            id="task-entry"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>

        <h4>All the tasks!</h4>
        <Count value={this.state.todos.length} />

        <ul>
          {this.state.todos.map((todo, index) => (
            <li key={index}>
              {this.state.editingIndex === index ? (
                <>
                  <input
                    type="text"
                    value={this.state.editInputVal}
                    onChange={this.handleEditInputChange}
                  />
                  <button
                    type="button"
                    onClick={() => this.handleEditSave(index)}
                  >
                    Resubmit
                  </button>
                </>
              ) : (
                <>
                  <span>{todo}</span>
                  <button
                    type="button"
                    onClick={() => this.handleEditStart(index, todo)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => this.handleDelete(index)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    );
  }
}

class Count extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return <p>Tasks: {this.props.value}</p>;
  }
}

export default ClassInput;
