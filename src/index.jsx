import React from 'react';
import { createRoot } from 'react-dom/client';
import Amplify from 'aws-amplify';
import { AmplifyProvider, Authenticator } from '@aws-amplify/ui-react';
import awsconfig from './aws-exports';
import App from './App';

Amplify.configure(awsconfig);

createRoot(document.getElementById('root')).render(
  <AmplifyProvider>
    <Authenticator>
      <App />
    </Authenticator>
  </AmplifyProvider>
);