import "./App.css";
// import Home from './Home';
// import Header from './Common/Header';
import { Outlet } from "react-router-dom";
import Header from "./Common/Header";
import { useEffect, useState } from "react";

function App() {
  const [authen, setAuthen] = useState(localStorage.getItem("auth") === "true");
  const [data, setData] = useState([]);
  useEffect(() => {
  const fetchAPI = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/customers");
      const resdata = await response.json();
      setData(resdata);
    } catch (err) {
      console.log(err);
    }
  };
  fetchAPI();
}, []);

const deleteUser = async (id) => {
  try {
    await fetch(`http://localhost:5000/api/customers/${id}`, {
      method: "DELETE",
    });

    setData((prev) => prev.filter((c) => c.id !== id));
  } catch (err) {
    console.error(err);
  }
};



  const updateUser = (updatedUser) => {
  setData((prev) =>
    prev.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    )
  );
};


  return (
    <div className="App">
      {authen && <Header />}
      <Outlet
        context={{ setAuthen, data, setData, deleteUser, updateUser }}
      ></Outlet>
    </div>
  );
}

export default App;
