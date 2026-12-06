import { renderToString } from 'react-dom/server';
import App from './App';
import { routes, findRoute } from './routes';
import { headFor, llmsTxt } from './seo';
import { agency } from './content';

export const render = (path: string) => renderToString(<App route={findRoute(path)} />);
export { routes, headFor, llmsTxt, agency };
