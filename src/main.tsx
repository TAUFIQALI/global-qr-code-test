import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/scss/main.scss';

const rootElement = document.getElementById('globalQrCode-root');

if (!rootElement) throw Error('root element not found');

const root = ReactDOM.createRoot(rootElement);

const rootLoadingElement = document.getElementById('root_loading');
if (rootLoadingElement) rootLoadingElement.remove();

root.render(<App />);
