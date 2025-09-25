import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { withNavigation } from "./withNavigation";
import './App.css';
import ContactDetails from './components/ContactDetails';
// import {uuid} from 'uuidv4';
import { v4 as uuidv4 } from 'uuid';
import api from "./api/contacts";
import Header from './components/Header';
import AddContact from './components/AddContact';
import EditContact from './components/EditContact';
import ContactList from './components/ContactList';

function App() {
  //const LOCAL_STORAGE_KEY = "contacts";
  const [contacts, setContacts] = useState([]);   //state define kr rhe h contacts=currentcontact,setContacts=
  //fn jo update krega ,initial val  empty
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const retrieverContacts = async () => {          //api GET req k use krke data fetch kr rhe h
    const response = await api.get("/contacts");   // kyunki time leta h task kaafi to uske liye wait kr rhr h-await
    return response.data;                           //async fn sync bn gya
  }
  const addContactHandler = async (contact) => {
    console.log(contact);
    const response = await api.post("/contacts", contact);
    console.log(response);
    setContacts([...contacts, response.data]);
  };

  const updateContactHandler = async (contact) => {
    const response = await api.put(`/contacts/${contact.id}`, contact);
    console.log(response.data);
    //     contacts.map(...) → purani list ko iterate karta hai.
    // Har contact (c) ko check karta hai:
    // Agar c.id === updatedContact.id hai → matlab wahi contact update hua hai → use replace kar do updatedContact se.
    // Warna → purana c waisa ka waisa hi return karo.
    const updatedContact = response.data;
    setContacts(
      contacts.map((c) => (c.id === updatedContact.id ? updatedContact : c))
    );


  };

  const RemoveContactHandler = async (id) => {
    try {
      await api.delete(`/contacts/${id.toString()}`); // backend ke liye
      const newContactList = contacts.filter(contact => contact.id.toString() !== id.toString()); // frontend filter
      setContacts(newContactList);
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);
    }
  };

  const searchHandler = (searchTerm) => {
    setSearchTerm(searchTerm);
    if (searchTerm !== "") {
      const newContactList = contacts.filter((contact) => {
        return Object.values(contact).join("").toLowerCase().includes(searchTerm.toLowerCase());
      });
      setSearchResults(newContactList);
    } else {
      setSearchResults(contacts);
    }
  };

  useEffect(() => {
    const getAllContacts = async () => {
      const allContacts = await retrieverContacts();
      setContacts(allContacts);

    };

    getAllContacts();
  }, []);



  // useEffect(() => {
  //   localStorage.setItem("contacts", JSON.stringify(contacts));
  // }, [contacts]);






  // useEffect(() => {
  //   const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
  //   if (saved) setContacts(saved);
  // }, []);


  //neeche Route components ka use karke alag-alag paths ke liye specific components render kiye ja rahe hain.
  return (
    <div className="ui container">
      <Router>
        <Header />
        <Routes>


          <Route path="/add"
            element={
              <AddContact
                addContactHandler={addContactHandler} />} />
          <Route path="/"
            element={<ContactList
              contacts={searchTerm.length < 1 ? contacts : searchResults}
              getContactId={RemoveContactHandler}
              term={searchTerm}
              searchKeyword={searchHandler} />} />
          <Route
            path="/contact/:id"
            element={<ContactDetails />} />
          <Route
            path="/edit/:id"
            element={
              <EditContact contacts={contacts} updateContactHandler={updateContactHandler} />} />
          {/* <AddContact addContactHandler={addContactHandler} /> */}
          {/* <ContactList contacts={contacts} getContactId= {RemoveContactHandler} />*/}
        </Routes >
      </Router>
    </div>
  );
}

export default App;
