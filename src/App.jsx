import { BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
import Inventory from "./pages/Inventory";
import RemainingItems from "./pages/RemainingItems";
import RemovedItems from "./pages/RemovedItems";
import AddItemsForm from "./pages/AddItemsForm";


function App(){
  return (
    <div>
      <Router>
        <div>
          <nav>
            <ul>
              <li>
                <Link to='/inventory'>Inventory</Link>
              </li>
              <li>
                <Link to='/removeditems'>Removed Items</Link>
              </li>
              <li>
                <Link to='/remainingitems'>Remaining Items</Link>
              </li>
              <li>
                <Link to='/'>Add New Items</Link>
              </li>
            </ul>
          </nav>

          <Routes>
            <Route path='/inventory' element={<Inventory />}/>
            <Route path='/remainingitems' element={<RemainingItems />}/>
            <Route path='/removeditems' element={<RemovedItems />}/>
            <Route path='/' element={<AddItemsForm />}/>
          </Routes>
        </div>
      </Router>
    </div>
  )
}

export default App;