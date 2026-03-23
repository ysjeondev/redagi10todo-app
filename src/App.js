import './App.css';
import React, { useState, useRef, useCallback } from 'react';
import TodoTemplate from './components/TodoTemplate';
import TodoInsert from './components/TodoInsert';
import TodoList from './components/TodoList';

function createBulkTodos(){
  const array = [];
  for(let i =1; i<=2500;i++){
    array.push({
      id:i,
      text:`할 일 ${i}`,
      checked:false
    })
  }
  return array;
}

const App = () => {
  const [todos, setTodos] = useState(createBulkTodos
   );

  const nextId = useRef(2501);

  //삭제하기
 const onRemove = useCallback((id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, []);


  const onInsert = useCallback((text) => {
    const todo = {
      id: nextId.current,
      text,
      checked: false,
    };

    setTodos((prevTodos) => prevTodos.concat(todo));
    nextId.current += 1;
  }, []);

  //수정기능
  const onToggle = useCallback(
	  id => {
		  setTodos(
			  todos.map(todo =>
			  	todo.id === id ? { ...todo, checked: !todo.checked } : todo,
		    ),
	    );
	  },
	  [todos],
  )


  return (
    <TodoTemplate>
      <TodoInsert onInsert={onInsert} />
      <TodoList todos={todos} onRemove={onRemove} onToggle={onToggle} />
    </TodoTemplate>
  );
};

export default App;