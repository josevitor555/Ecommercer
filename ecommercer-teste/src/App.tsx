import './App.css'

// Shadcn components
import { Button } from './components/ui/button'

const App = () => {

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <h1 className='text-3xl font-bold underline'> Olá, mundo! </h1>
      <Button>Click me</Button>
    </div>
  )
}

export default App
