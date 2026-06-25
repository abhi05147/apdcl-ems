import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StatePage from './pages/StatePage';
import CirclePage from './pages/CirclePage';
import ESDPage from './pages/ESDPage';
import SubstationPage from './pages/SubstationPage';
import FeederPage from './pages/FeederPage';
import DTRPage from './pages/DTRPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StatePage />} />
        <Route path="/circle/:circleId" element={<CirclePage />} />
        <Route path="/circle/:circleId/esd/:esdId" element={<ESDPage />} />
        <Route path="/circle/:circleId/esd/:esdId/ss/:substationId" element={<SubstationPage />} />
        <Route path="/circle/:circleId/esd/:esdId/ss/:substationId/feeder/:feederId" element={<FeederPage />} />
        <Route path="/circle/:circleId/esd/:esdId/ss/:substationId/feeder/:feederId/dtr/:dtrId" element={<DTRPage />} />
      </Routes>
    </BrowserRouter>
  );
}
