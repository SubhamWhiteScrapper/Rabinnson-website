import { useLayoutEffect, useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeProvider';
import { LenisContext } from './context/LenisContext';
import ContainerTheme from './theme/ContainerTheme';
import Lenis from '@studio-freight/lenis';

import { routes } from './routes';

import './App.css';

function App() {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useLayoutEffect(() => {
    const _lenis = new Lenis({ smoothWheel: true });
    setLenis(_lenis);

    const raf = (time: number) => {
      _lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      _lenis.destroy();
    };
  }, []);

  const router = createBrowserRouter(routes());

  if (!lenis) return null;

  return (
    <ThemeProvider>
      <ContainerTheme>
        <LenisContext.Provider value={lenis}>
          <RouterProvider router={router} />
        </LenisContext.Provider>
      </ContainerTheme>
    </ThemeProvider>
  );
}

export default App;
