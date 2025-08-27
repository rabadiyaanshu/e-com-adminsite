import { useEffect, useState } from "react";
import Footer from "../Componet/Footer";
import Navbar from "../Componet/Navbar";
import Sidebar from "../Componet/Sidebar";



const Dashboard4 = () =>{
    const [data, setData] = useState({});
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Fetch dashboard summary
    fetch("http://localhost:5298/api/dashboard/summary")
      .then((res) => res.json())
      .then((result) => {
        console.log("Summary:", result);
        setData(result);
      });


    
  }, []);

        return (
            <>
                <Navbar/>
                <Sidebar/>
                    
                <Footer/>
            </>
        );
};
export default Dashboard4;