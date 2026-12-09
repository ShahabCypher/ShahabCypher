import Layout from "layout/Layout";
import ThemeProvider from "contexts/ThemeContext";
import HomePage from "pages/HomePage";

const App = () => {
  return (
    <ThemeProvider>
      <Layout>
        <HomePage />
      </Layout>
    </ThemeProvider>
  );
};

export default App;
