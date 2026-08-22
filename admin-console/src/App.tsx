
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SocketProvider } from './context/SocketContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Brands } from './pages/Brands';
import { Competitors } from './pages/Competitors';
import { Dosing } from './pages/Dosing';
import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SocketProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/competitors" element={<Competitors />} />
              <Route path="/dosing" element={<Dosing />} />
            </Routes>
          </Layout>
        </Router>
      </SocketProvider>
    </QueryClientProvider>
  );
}

export default App;
