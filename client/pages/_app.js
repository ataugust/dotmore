import '../styles/globals.css';
import '../styles/landing.css';

// This App component is the top-level component which will be common across all the different pages.
// We use it here to import our global stylesheet.
function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;

