import { use, useEffect, useState } from 'react';
import {AiOutlineDelete, AiOutlineEdit} from 'react-icons/ai';
import {BsCheckLg} from 'react-icons/bs';
import './App.css';


function App() {
  const [iscompleteScreen, setIscompleteScreen] = useState(false);
  const [allTodos, setTodos] = useState([]);
  const [newTitle,setNewTitle] = useState("");
  const [newDescription,setNewDescription] = useState("");
  const [textError, setTextError] = useState(false);
  const [completedTodos, setCompletedTodos] = useState([]);
  const [currentEdit, setCurrentEdit] = useState("");
  const [currentEditedItem, setCurrentEditedItem] = useState("");

  const handleAddTodo = () => {
    if (newTitle.trim() === "" || newDescription.trim() === ""){
      setTextError(true);
      return;
    }

    let newTodoItem = {
      title:newTitle,
      description:newDescription,
    }

    let updatedTodoArr = [...allTodos];
    updatedTodoArr.push(newTodoItem);
    setTodos(updatedTodoArr);
    localStorage.setItem('todolist', JSON.stringify(updatedTodoArr));
    
    setNewTitle("");
    setNewDescription("");

    setTextError(false);
  }

  const handleDeleteTodo = (index) => {
    let reducedTodo = [...allTodos];
    reducedTodo.splice(index, 1);

    localStorage.setItem('todolist', JSON.stringify(reducedTodo));
    setTodos(reducedTodo);
  }

  const handleComplete = (index) => {
    let now = new Date();
    let dd = now.getDate();
    let mm = now.getMonth() + 1;
    let yyyy = now.getFullYear();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let completedOn = dd + '-' + mm + '-' + yyyy + ' at ' + h + ':' + m + ':' + s;

    let filteredItem = {
      ...allTodos[index],
      completedOn: completedOn
    }

    let updatedCompletedArr = [...completedTodos];
    updatedCompletedArr.push(filteredItem);
    setCompletedTodos(updatedCompletedArr);
    handleDeleteTodo(index);
    localStorage.setItem('completedTodos', JSON.stringify(updatedCompletedArr))
  }

  const handleDeleteCompletedTodo = (index) => {
    let reducedTodo = [...completedTodos];
    reducedTodo.splice(index, 1);

    localStorage.setItem('completedTodos', JSON.stringify(reducedTodo));
    setCompletedTodos(reducedTodo);
  }


  useEffect(() => {
    let saveTodo = JSON.parse(localStorage.getItem('todolist'));
    let savedCompletedTodo = JSON.parse(localStorage.getItem('completedTodos'));
    if(saveTodo){
      setTodos(saveTodo);
    }
    if(savedCompletedTodo){
      setCompletedTodos(savedCompletedTodo);
    }
  },[])

  const handleEdit = (ind, item) => {
    console.log(ind);
    setCurrentEdit(ind);
    setCurrentEditedItem(allTodos[ind]);;
  }

  const handleUpdateTitle = (value) => {
    setCurrentEditedItem((prev)=>{
      return {...prev, title:value}
    })
  }

  const handleUpdateDescription = (value) => {
    setCurrentEditedItem((prev)=>{
      return {...prev, description:value}
    })
  }

  const handleUpdateTodo = () => {
    let newTodo = [...allTodos];
    newTodo[currentEdit] = currentEditedItem;
    setTodos(newTodo);
    setCurrentEdit("");
    localStorage.setItem('todolist', JSON.stringify(newTodo));
  }

  return (
    <div className="App">
      <h1>To-Do-List</h1>

      <div className="todo-wrapper">
        <div className="todo-input">
          <div className="todo-input-item">
            <label>Title</label>
            <input 
              type="text" 
              value={newTitle} 
              onChange={(e) => setNewTitle(e.target.value)} 
              placeholder="제목을 입력해주세요"
            />
          </div>
          <div className="todo-input-item">
            <label>Description</label>
            <input 
              type="text" 
              value={newDescription} 
              onChange={(e) => setNewDescription(e.target.value)} 
              placeholder="내용을 입력해주세요"
            />
          </div>
          <div className="todo-input-item">
            <button 
              type="button" 
              onClick={handleAddTodo}
              className="primaryBtn">
              Add
            </button>
          </div>
        </div>
        {textError && <p style={{ color: 'red', fontSize: '15px' }}>모두 입력해야 합니다!</p>}

        <div className="btn-area">
          <button 
            className={`secondaryBtn ${iscompleteScreen === false && 'active'}`} 
            onClick={() => setIscompleteScreen(false)}
          >
            Todo
          </button>
          <button 
            className={`secondaryBtn ${iscompleteScreen === true && 'active'}`} 
            onClick={() => setIscompleteScreen(true)}
          >
            Completed
          </button>
        </div>

        <div className="todo-list">
          
          {iscompleteScreen === false && allTodos.map((item, index) => {
            if(currentEdit === index){
              return (
                <div className='edit_wrapper' key={index}>
                  <input 
                    placeholder='Updated Title' 
                    value={currentEditedItem.title}
                    onChange={(e)=>handleUpdateTitle(e.target.value)}
                  />
                  <textarea 
                    rows={4}
                    placeholder='Updated Title' 
                    value={currentEditedItem.description}
                    onChange={(e)=>handleUpdateDescription(e.target.value)}
                  />
                  <button 
                    type="button" 
                    onClick={handleUpdateTodo}
                    className="primaryBtn">
                    Update
                  </button>
                </div>
              )
            }else{
              return(
                <div className="todo-list-item" key={index}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div>
                    <AiOutlineDelete 
                      className="trash-icon" 
                      onClick={()=>handleDeleteTodo(index)}
                      title='delete?'
                    />
                    <BsCheckLg 
                      className="check-icon"
                      onClick={()=>handleComplete(index)}
                      title='Complete?'
                    />
                    <AiOutlineEdit 
                      className='check-icon'
                      onClick={()=>handleEdit(index,item)}
                      title='Edit?'
                    />
                  </div>
                </div> 
              )
            }
            
          })}

          {iscompleteScreen === true && completedTodos.map((item, index)=>{
            return(
              <div className="todo-list-item" key={index}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p><small>Completed On: {item.completedOn}</small></p>
                </div>
                <div>
                  <AiOutlineDelete 
                    className="trash-icon" 
                    onClick={()=>handleDeleteCompletedTodo(index)}
                    title='delete?'
                  />
                </div>
              </div> 
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
