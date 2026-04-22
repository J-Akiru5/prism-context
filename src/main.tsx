import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from './lib/firebase';

// Validate Connection to Firestore as per guidelines
async function testConnection() {
  try {
    // Attempting to fetch a non-existent document just to test core latency and connectivity
    await getDocFromServer(doc(db, '__prism_system__', 'connection_test'));
    console.log("Prism Context Engine: Cloud Link Established");
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Prism Engine Offline: Please check your Firebase configuration or network.");
    }
  }
}
testConnection();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
