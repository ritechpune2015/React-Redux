import './App.css'
import { useSelector,useDispatch } from 'react-redux'
import { increment,decrement } from './CounterSlice';

function App() {
  const count=useSelector(state=>state.counter.value);
  const dispatch=useDispatch();

  return (
    <>
     <h1> Counter Example </h1>
      Count: {count} <br />
      <input type="button" value="Increment" onClick={()=>dispatch(increment())} />
      || <input type="button" value="Decrement" onClick={()=>dispatch(decrement())} />
    </>
  )
}

export default App
