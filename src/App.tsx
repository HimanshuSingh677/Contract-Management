import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import ContractDetailPage from './pages/ContractDetailPage';
import BlueprintEditorPage from './pages/BlueprintEditorPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/contracts/:id" element={<ContractDetailPage />} />
      </Route>
      <Route path="/blueprints" element={<BlueprintEditorPage />} />
      <Route path="/blueprints/:id" element={<BlueprintEditorPage />} />
    </Routes>
  );
}

export default App;
