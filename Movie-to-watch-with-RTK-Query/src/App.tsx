import MovieCard from './components/MovieCard'
import './App.css'
import { store } from './app/store'
import { Provider } from 'react-redux'

function App() {
  return (
    <Provider store={store }>

      <MovieCard />
    </Provider>
)
}

export default App