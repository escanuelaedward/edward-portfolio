import { SiteHeader } from './components/SiteHeader';
import { HomeFoundation } from './features/home/HomeFoundation';

export function App() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><HomeFoundation /><footer><span>EDWARDES­CANUELA.COM</span><span>FOUNDATION // READY</span></footer></>;
}
