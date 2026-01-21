import CartContainer from './CartContainer';
import { useGlobalContext } from './context';
import Navbar from './Navbar';
import './App.css'
function App() {
  const {loading} = useGlobalContext()
  if (loading){
    return <main className="loading">
        <div className="loader"></div>
      </main>

  }
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <Navbar/>
      <CartContainer  />
    </div>
  );
}

export default App;