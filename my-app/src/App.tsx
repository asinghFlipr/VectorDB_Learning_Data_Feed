import React from 'react';
import './App.css'
import { RouterProvider } from 'react-router-dom';
import { router } from "./routes/browserRouter";
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';

function App() {

  return (
      <MantineProvider>
        <Notifications position="top-right" zIndex={1000} containerWidth={360} limit={3} />
        <RouterProvider router={router} />
      </MantineProvider>
  )
}

export default App