import './App.css';
import CustomRoute from './route/CustomRoute';
import { BrowserRouter } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
      <CustomRoute />
    </BrowserRouter>
  );
}

export default App;
