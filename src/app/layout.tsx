"use client";

import { Provider } from "react-redux";
import store from "../redux/store";

import Navbar from "../components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Provider store={store}>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              {children}
            </main>
            <footer style={{ textAlign: 'center', padding: '20px', backgroundColor: '#1e293b', color: 'white', marginTop: 'auto' }}>
              Hecho por: Javier Mejía - MF232724
            </footer>
          </div>
        </Provider>
      </body>
    </html>
  );
}