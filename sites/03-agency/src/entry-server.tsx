import { renderToString } from 'react-dom/server';
import App from './App';
import { agency, faq, steps, included, hero } from './content';

export const render = () => renderToString(<App />);
export { agency, faq, steps, included, hero };
