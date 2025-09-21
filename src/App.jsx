// import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import Login from './pages/LoginPage'
// import Register from './pages/RegisterPage'
// import CurdApp from './pages/CurdApp'
// import './App.css'
// import Api from './pages/Api.jsx'

// const App = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/CurdApp" element={<CurdApp />} />
//       <Route path="/*" element={<css />} />
//       <Route path="/Api" element={<Api />} />
//     </Routes>
//   )
// }

// export default App
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/LoginPage'
import Register from './pages/RegisterPage'
import CrudAppPage from './pages/CrudAppPage'
import ApiPage from './pages/ApiPage'

import './App.css'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/CrudApp" element={<CrudAppPage />} />
      <Route path="/Api" element={<ApiPage />} />
    </Routes>
  )
}

export default App
