
import Card1 from './components/Card1'  
import './App.css'

function App() {
  // let myObj = {
  //   username : "Rahul Kumar",
  //   age : 22
  // }
  return (
    <>
    <h1 className='bg-green-400 mb-5'>Rahul Kumar</h1>
    <Card1 username = "chai or code" />
    <Card1 username="Rahul" textBtn = "click me" />

    </>
  )
}

export default App
