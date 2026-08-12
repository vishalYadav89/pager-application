import { useState } from 'react'
import Form from '../component/form.jsx'
import MessageList from '../component/messageList.jsx';
import './App.css'
const App = () =>{
  const [refreshKey, setRefreshKey] = useState(0);

  const handleMessageSent = () => {
    setRefreshKey(key => key + 1);
  }

  return(
    <div className="app">
      <div className="container">
        <div className="shape1"></div>
        <div className="shape2"></div>
        <Form onSent={handleMessageSent} />
        <MessageList refreshKey={refreshKey} />
      </div>
    </div>
  )
}
export default App;