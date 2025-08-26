import { useState } from "react"
import { useRef } from "react"
import { useEffect } from "react"

export default function App() {
  const inputRef = useRef()
  const [theme, setTheme] = useState('light');
  const taskData = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : []
  const [todoList, setTodoList] = useState(taskData);
  const completedTasksLength = todoList.filter(task => task.completed).length;
  const activeTasksLength = todoList.length - completedTasksLength;
  const [filter, setFilter] = useState('All');

  const useDarkMode = (theme) => {
    useEffect(() => {
    if (theme === 'light') {
      document.body.classList.remove('dark');
    } else {
      document.body.classList.add('dark');
    }
  }, [theme])
  }
  useDarkMode(theme);
  const taskList = () => {
     switch (filter) {
      case 'All': return todoList.map(todo => 
                <li className="todo-item" key={todo.id} id={todo.id} draggable="true"
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}>
                  <div className="checkbox">
                    <div className={todo.completed ? 'checked' : 'circle'} onClick={() => toggleCheckbox(todo.id)}>
                      {todo.completed ? <img src="icon-check.svg" /> : null}
                    </div>
                    <p style={{textDecoration: todo.completed ? "line-through" : "none", color: todo.completed ? "#888" : theme === 'light' ? "black" : "white"}}>{todo.text}</p>
                  </div>
                  <div className="cross" onClick={() => deleteTask(todo.id)}>
                    <img src="icon-cross.svg" />
                  </div>
                </li>
              );
      case 'Active': return todoList.filter(task => !task.completed).map(todo => 
                <li className="todo-item" key={todo.id} id={todo.id} draggable="true"
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}>
                  <div className="checkbox">
                    <div className={todo.completed ? 'checked' : 'circle'} onClick={() => toggleCheckbox(todo.id)}>
                      {todo.completed ? <img src="icon-check.svg" /> : null}
                    </div>
                    <p style={{textDecoration: todo.completed ? "line-through" : "none", color: todo.completed ? "#888" : theme === 'light' ? "black" : "white"}}>{todo.text}</p>
                  </div>
                  <div className="cross" onClick={() => deleteTask(todo.id)}>
                    <img src="icon-cross.svg" />
                  </div>
                </li>
              );
      case 'Completed': return todoList.filter(task => task.completed).map(todo => 
                <li className="todo-item" key={todo.id} id={todo.id} draggable="true"
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}>
                  <div className="checkbox">
                    <div className={todo.completed ? 'checked' : 'circle'} onClick={() => toggleCheckbox(todo.id)}>
                      {todo.completed ? <img src="icon-check.svg" /> : null}
                    </div>
                    <p style={{textDecoration: todo.completed ? "line-through" : "none", color: todo.completed ? "#888" : theme === 'light' ? "black" : "white"}}>{todo.text}</p>
                  </div>
                  <div className="cross" onClick={() => deleteTask(todo.id)}>
                    <img src="icon-cross.svg" />
                  </div>
                </li>
              );
      default: return todoList.map(todo => 
                <li className="todo-item" key={todo.id} id={todo.id} draggable="true"
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}>
                  <div className="checkbox">
                    <div className={todo.completed ? 'checked' : 'circle'} onClick={() => toggleCheckbox(todo.id)}>
                      {todo.completed ? <img src="icon-check.svg" /> : null}
                    </div>
                    <p style={{textDecoration: todo.completed ? "line-through" : "none", color: todo.completed ? "#888" : theme === 'light' ? "black" : "white"}}>{todo.text}</p>
                  </div>
                  <div className="cross" onClick={() => deleteTask(todo.id)}>
                    <img src="icon-cross.svg" />
                  </div>
                </li>
              );
    }
  }
  function handleDragStart(e) {
    e.currentTarget.style.opacity = '0.4';
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.currentTarget.id);
  }
  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    return false;
  }
  function handleDragEnter(e) {
    e.currentTarget.classList.add('over');
  }
  function handleDragLeave(e) {
    e.currentTarget.classList.remove('over');
  }
  function handleDrop(e) {
    e.stopPropagation();
    const draggedId = e.dataTransfer.getData('text/plain');
    const targetId = e.currentTarget.id;
    if (draggedId !== targetId) {
      const draggedIndex = todoList.findIndex(task => task.id.toString() === draggedId);
      const targetIndex = todoList.findIndex(task => task.id.toString() === targetId);
      const updatedTasks = [...todoList];
      const [draggedTask] = updatedTasks.splice(draggedIndex, 1);
      updatedTasks.splice(targetIndex, 0, draggedTask);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      setTodoList(updatedTasks);
    }
    e.currentTarget.classList.remove('over');
    return false;
  }
  function handleDragEnd(e) {
    e.currentTarget.style.opacity = '1';
    const items = document.querySelectorAll('.todo-item');
    items.forEach(item => item.classList.remove('over'));
  }

  function deleteTask(id){
    const clickedTask = todoList.findIndex(task => task.id === id);
    const updatedTasks = [...todoList]
    updatedTasks.splice(clickedTask, 1);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    setTodoList(updatedTasks);
  }
  function toggleCheckbox(id){
    const clickedTask = todoList.findIndex(task => task.id === id);
    const updatedTasks = [...todoList]
    updatedTasks[clickedTask].completed = !updatedTasks[clickedTask].completed
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    setTodoList(updatedTasks);
  }
  function clearCompleted(){
    const updatedTasks = todoList.filter(task => !task.completed)
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    setTodoList(updatedTasks);
  }
  function addTask(){
    const newTask = {
      id: Date.now(),
      text: inputRef.current.value,
      completed: false
    }
    const updatedTasks = [...todoList, newTask]
    setTodoList(updatedTasks)
    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    inputRef.current.value = ''
  }
  addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && inputRef.current.value.trim() !== '') {
      addTask();
    }
  })
  return (
    <div className="container">
      <div className="background" style={{backgroundImage: theme === 'light' ? "url(bg-mobile-light.jpg)" : "url(bg-mobile-dark.jpg)"}}></div>
      <header>
        <h1>TODO</h1>
        <div className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          <img src={theme === 'light' ? "icon-moon.svg" : "icon-sun.svg"} />
        </div>
      </header>
      <form className="todo-form">
        <div className="input-container">
          <div className="input" style={{backgroundColor: theme === 'light' ? "white" : "hsl(235, 24%, 19%)"}}>
            <div className="circle"></div>
            <input type="text" style={{color: theme === 'light' ? "black" : "white"}} ref={inputRef} placeholder="Create a new todo..." />
          </div>
        </div>
        <div className="todo-container" style={{backgroundColor: theme === 'light' ? "white" : "hsl(235, 24%, 19%)"}}>
          <ul className="todo-list">
            {
              taskList()
            }
          </ul>
          <div className="todo-footer">
            <p>{activeTasksLength} item left</p>
            <button className="clear-completed" onClick={clearCompleted}>Clear Completed</button>
          </div>
        </div>
        <div className="filters" style={{backgroundColor: theme === 'light' ? "white" : "hsl(235, 24%, 19%)"}}>
          <button type="button" className="filter-button" onClick={() => setFilter('All')}>All</button>
          <button type="button" className="filter-button" onClick={() => setFilter('Active')}>Active</button>
          <button type="button" className="filter-button" onClick={() => setFilter('Completed')}>Completed</button>
        </div>
      </form>
      <p className="drag-drop">Drag and drop to reorder list</p>
    </div>
  )
}