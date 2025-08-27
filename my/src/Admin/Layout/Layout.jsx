import ContentWrapper from '../Componet/Content-Wrapper';
import ControlSidebar from '../Componet/Control-Sidebar';
import Navbar from '../Componet/Navbar';
import Sidebar from '../Componet/Sidebar';
import Footer from '../Componet/Footer';

const Layout = () => {
  return (
    <>
        <Navbar />
        <Sidebar />
        
        <ControlSidebar />
        <ContentWrapper />
        <Footer />
    </>
  );
};

export default Layout;