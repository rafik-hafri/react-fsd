
import { RoutesProvider, StoreProvider } from "./providers"
import { AppRouter } from "./router"

function App() {
  

  return (
    <StoreProvider> 
      <RoutesProvider>
        <AppRouter />
      </RoutesProvider>
   </StoreProvider>
  )
}

export default App
