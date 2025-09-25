import React,{useRef} from 'react';
import '../App.css';
import { Link } from "react-router-dom";
import ContactCard from './ContactCard';

const ContactList = (props) => {
    console.log(props);
    const inputE1=useRef("");

    const RemoveContactHandler = (id) => {
        if (window.confirm("Are you sure you want to delete this contact?")) {
            props.getContactId(id);
        }
    };

    // const contacts = [{
    //     id: "1",
    //     name: "Trisha",
    //     email: "dhariyatrisha@gmail.com",
    // },
    // ];

    const renderContactList = props.contacts.map((contact) => {
        return (<ContactCard
            contact={contact}
            clickHandler={RemoveContactHandler}
            key={contact.id} />);


    });
    const getSearchTerm =()=>{
        console.log(inputE1.current.value);
        props.searchKeyword(inputE1.current.value);

    };
    return (
        < div className="main">
            <div className="ui clearing segment">
                <h2 className="ui left floated header">Contact List</h2>
                <Link to="/add">
                    <button className="ui button blue right floated">Add Contact</button>
                </Link>

            </div>
            <div className="ui black search">
                <div className="ui icon input" style={{ width: "100%" }}>
                    <input
                     ref={inputE1}
                      type="text"
                      placeholder="search" 
                      className="promt" 
                      style={{ width: "100%" }}
                       value= {props.term} 
                       onChange= {getSearchTerm }                />
                    <i className="search icon"></i>
                </div>
            </div>
            <div className="ui celled list">
                 {renderContactList}
                {renderContactList.length >0
                ? renderContactList
                : "No Contacts Available"}
                </div>
        </div>

    );



};

export default ContactList;