import { useState, useEffect } from "react";

import Header from "./Header";
import Footer from "./Footer";
import ThreeBackground from "components/three/ThreeBackground";
import MouseEffects from "components/effects/MouseEffects";
import Loader from "components/modules/Loader";

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative">
      <ThreeBackground />
      <MouseEffects />

      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header />
          <main className="flex-grow flex flex-col items-center max-w-screen mx-auto mt-20 relative z-10">
            {children}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default Layout;
