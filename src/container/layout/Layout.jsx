import { Fragment } from "react/jsx-runtime";
import Footer from "../../component/footer/footer";
import Header from "../../component/header/Header";

const Layout = ({ children }) => {
  return (
    <Fragment>
      <Header />
      {children}
      <Footer />
    </Fragment>
  );
};

export default Layout;
