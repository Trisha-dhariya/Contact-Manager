import React from 'react';
import { useLocation, Link } from "react-router-dom";

import user2 from '../images/user2.png';

const ContactDetails = () => {
 const location = useLocation();
  const contact = location.state?.contact;

  const name = contact?.name || "Unknown";
  const email = contact?.email || "No email provided";

     
  return (
        <div className="main">
             <div className="ui card centered">
                <div className="image">
                    <img src={user2} alt="user"/>
                </div>
                <div className="content">
                    <div className="header">{name}</div>
                    <div className="description">{email}</div>
                </div>
            </div>
             <div className="center-div"
                style={{ marginTop: "40px" }}>
              <div className="ui center aligned grid">
               <Link to="/">
                 <button className="ui button  blue" >Back to Contact List</button>
              </Link>
              </div>  
      </div>
        </div>
    );
};
export default ContactDetails;