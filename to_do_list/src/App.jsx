import { use, useCallback, useEffect, useState } from "react"
import './App.css';
import { supabase } from "./lib/supabase";


/*
[{
  id: String
  text: String,
  completed: Boolean,
}]
*/



function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  //데이터 (READ)
  //컴포넌트 렌더링이 끝난 후
  //supabase의 todos 데이블의 데이터를 가져온 후
  //setTodos를 활용하여 todos 업데이트\

  useEffect(() => {
    fetchTodos(); //렌더링이 끝난 후 시행
  }, [])

  const fetchTodos = async () => {
    try{
      let { data, error } = await supabase.from('todos').select('*')

      if(error){
        console.log(error);
        return;
      }
      setTodos(data || []);

    }catch (error) {
      console.log(error);
    }
  };

  //데이터를 추가 (CREATE)

  const addTodo = async (e) => {
    e.preventDefault(); //submit 을 통한 새로고침 방지

    try {
      const { data } = await supabase
        .from('todos')
        .insert([{ text : inputValue }])
        .select()

        console.log(data);

      if(data && data.length > 0) {
        setTodos([data[0], ...todos]);
      }

      setInputValue(''); //텍스트 다시 초기화
    } catch (error) {
      console.log(error);
    }

    /*
    const newTodo = {
      id : new Date().toString(),
      text : inputValue,
      completed : false,
    }

    setTodos([newTodo, ...todos]);
    setInputValue(''); //텍스트 다시 초기화
    */
  }

  //데이터 업데이트 (UPDATE)
  
  const toggleTodo = async (id) => {

    try{
      // id에 해당하는 rodo 데이터 객체를 가져올 것(completed 값)
      // id에 해당하는 Supabase todo 데이터 객체에 completed값을 업데이트
      // setTodos 데이터 업데이트

      const todo = todos.find(t => t.id === id); //id가 일치하는 todo 값을 저장

      if(!todo) return;

      
      const { data, error } = await supabase
        .from('todos')
        .update({ completed: !todo.completed })
        .eq('id', id)
        .select()

      if(error){
        console.log(error);
        return;
      }

      if(data && data.length > 0){
        setTodos(todos.map((todo) => todo.id === id ? data[0] : todo))
      }
    }catch (error) {
      console.log(error);
    }
  }

  //데이터 삭제 (DELETE)
  const deleteTodo = async (id) => {

    try{
      const { error } = await supabase.from('todos').delete().eq('id', id)

      if(error){
        console.log(error);
        return;
      }

      setTodos(
      todos.filter(todo => todo.id !== id)
      //id가 같은 todos만 빼내서 새 Todos를 만든다 -> 삭제와 같은 기능
      )
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
     <div className="app">
      <div className="todo-container">
        <header className="header">
          <h1>🫡To-Do-List</h1>
          <p className="subtitle">일정을 체계적으로 관리하세요</p>
        </header>
        <form className="input-form" onSubmit={addTodo}>
          <input
            type="text"
            value={inputValue}
            onChange={(e)=>setInputValue(e.target.value)}
            placeholder="새로운 할 일을 입력하세요."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            추가
          </button>
        </form>
        <div className="todo-list">
          {
            todos.length === 0 ? (
              <div className="emty-state">아직 할 일이 없습니다</div>
            ) : (
              todos.map((todo) =>
              <div 
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <label className="todo-checkbox">
                  <input type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)} />
                </label>
                <span className="todo-text">{todo.text}</span>
                <button
                  className="delete-button"
                  onClick={() =>deleteTodo(todo.id)}
                >
                  🗑️
                </button>
              </div>)
            )
          }
        </div>

      </div>
     </div>
    </>
  )
}

export default App
