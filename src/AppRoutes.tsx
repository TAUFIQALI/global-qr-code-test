import { Route, Routes } from 'react-router-dom';
import ErrorPage from './common/ErrorPage';

const AppRouters: React.FC = () => {
  return (
    <Routes>
      {/* ## ========== App Routes  ========== ## */}
      <Route path='/*' element={<ErrorPage />} />
    </Routes>
  );
};

export default AppRouters;
