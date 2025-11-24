import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Lists from "./Lists";
import CreateList from "./CreateList";

const API_URL = "http://localhost:8080/api/books";

function App() {
  const [alldata, setAlldata] = useState([]);
  const [singledata, setSingledata] = useState({
    _id: "",
    title: "",
    author: ""
  });

  // Load all books when the app first renders
  useEffect(() => {
    getAll();
  }, []);

  // Shared change handler for Create + Update modals
  const handleChange = (event) => {
    const { name, value } = event.target;
    setSingledata((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // GET all books
  const getAll = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setAlldata(data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  // GET single book (for Update modal)
  const getSingle = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`);
      const data = await res.json();
      setSingledata(data);
    } catch (err) {
      console.error("Error fetching single book:", err);
    }
  };

  // CREATE book
  const createList = async () => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: singledata.title,
          author: singledata.author
        })
      });

      await res.json();
      setSingledata({ _id: "", title: "", author: "" });
      getAll();
    } catch (err) {
      console.error("Error creating book:", err);
    }
  };

  // UPDATE book
  const updateList = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: singledata.title,
          author: singledata.author
        })
      });

      await res.json();
      setSingledata({ _id: "", title: "", author: "" });
      getAll();
    } catch (err) {
      console.error("Error updating book:", err);
    }
  };

  // DELETE book
  const deleteList = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });
      getAll();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>MongoDB Book List</h2>

      <div className="mb-3">
        <CreateList
          alldata={alldata}
          singledata={singledata}
          handleChange={handleChange}
          createList={createList}
        />

        {/* Optional: keep Get Lists button to manually refresh */}
        <button className="btn btn-primary ms-2" onClick={getAll}>
          Get Lists
        </button>
      </div>

      <Lists
        alldata={alldata}
        singledata={singledata}
        handleChange={handleChange}
        getSingle={getSingle}
        updateList={updateList}
        deleteList={deleteList}
      />
    </div>
  );
}

export default App;
