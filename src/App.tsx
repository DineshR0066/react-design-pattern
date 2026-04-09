import {ComponentsTrial} from './components/ComponentsTrial'
// import { CustomerDetail } from './components/CustomerDetail';
// import { LoginUser } from './components/Login';
import { QueryClientProvider, QueryClient  } from '@tanstack/react-query';
import './App.css';

const queryClient = new QueryClient();
function App() {
  return (
    <>
    <ComponentsTrial/>
    <QueryClientProvider client={queryClient}>
      {/* <CustomerDetail/> */}
      {/* <LoginUser /> */}
    </QueryClientProvider>
    
    </>
  );
}

export default App
