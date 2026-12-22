import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { HomePage } from '@/pages/HomePage';
import { ShopifyAppsPage } from '@/pages/ShopifyAppsPage';
import { CollectionTreePage } from '@/pages/CollectionTreePage';
import { ContactPage } from '@/pages/ContactPage';
import { ROUTES } from '@/constants/routes';

function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path={ROUTES.home}
          element={
            <AppLayout>
              <HomePage />
            </AppLayout>
          }
        />
        <Route
          path={ROUTES.shopify}
          element={
            <AppLayout>
              <ShopifyAppsPage />
            </AppLayout>
          }
        />
        <Route
          path={ROUTES.collectionTree}
          element={
            <AppLayout>
              <CollectionTreePage />
            </AppLayout>
          }
        />
        <Route
          path={ROUTES.contact}
          element={
            <AppLayout>
              <ContactPage />
            </AppLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
