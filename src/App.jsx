import { useState,useEffect } from 'react'
import './app.css';

function App() {
    const Initialtodos = [{
        id:1,
        title:"go to gym",
        completed:false
    } ];
        const [input,setInput] = useState('')
        const [todos,setTodos] = useState([...Initialtodos])

    function handleEvent(event){
        setInput(event.target.value)
    }
    function Add(){
        if(input !==''){
            const newtodo = {
                id:Date.now(),
                title:input,
                completed:false
            }
            setTodos([...todos,newtodo])
            setInput('')
        }
        
            
        
    }
    function deleteTodo(indextoDelete){
        let newTodos = todos.filter((x)=>{
            return x.id !== indextoDelete
        })
        console.log(newTodos)
        console.log(indextoDelete)
        setTodos(newTodos)
        
    }
    function completeTodo(indexToComplete){
        const updatedTodo = todos.map((x)=>{
            if(x.id === indexToComplete){
                x = {
                        ...x,
                        completed: !x.completed
                    }
                
            }
            return x
        })
        setTodos(updatedTodo);
    }
    
    
    return <div style={{margin:10,padding:20}}>
            <h1>Todo App</h1>
            <input onChange={handleEvent} placeholder='Enter todo' value={input}/>
            <button onClick={Add} >Add</button>
            {todos.map((x)=>{
                return <li key={x.id} style={{textDecoration:x.completed ?'line-through':'none'}}>{x.title}
                <button style={{marginLeft:10}} onClick={()=>{
                    deleteTodo(x.id)
                }}>Delete</button>
                <button onClick={()=>{
                    completeTodo(x.id)
                }}>Completed</button>
                </li>
            })}
        </div>
}








  
export default App
