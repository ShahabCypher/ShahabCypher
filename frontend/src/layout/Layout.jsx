import { lazy, Suspense } from "react";

import Header from "./Header";
import Footer from "./Footer";
import MouseEffects from "components/effects/MouseEffects";

// three.js is most of the bundle: load it after the page content has shown
const ThreeBackground = lazy(() => import("components/three/ThreeBackground"));

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      <MouseEffects />

      <Header />
      <main id="main-content" className="flex-grow flex flex-col items-center max-w-screen mx-auto mt-20 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
