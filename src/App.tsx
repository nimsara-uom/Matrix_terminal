import { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import HudFrame from './components/HudFrame';
import Terminal from './components/Terminal';
import './index.css';

function App() {
  const [matrixOn, setMatrixOn] = useState(true);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#000' }}>
      {matrixOn && <MatrixRain />}
      <HudFrame />
      <Terminal matrixOn={matrixOn} setMatrixOn={setMatrixOn} />
    </div>
  );
}

export default App;
