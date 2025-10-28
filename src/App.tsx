import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router-dom';
import './assets/scss/main.scss';
import AppRouters from './AppRoutes';
import ThemeWrapper from './common/GlobalWrapper/ThemeWrapper';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeWrapper>
        <AppRouters />
        <Toaster position='top-right' />
      </ThemeWrapper>
    </BrowserRouter>
  );
};

export default App;
