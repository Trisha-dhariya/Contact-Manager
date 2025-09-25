import React,{ Component } from 'react';
import '../App.css';
import  withRouter from './withRouter';

// function ContactDetail() {
//   const location = useLocation();
//   const { id, name, email } = location.state?.contact || {};

//   return (
//     <div>
//       <h2>Contact Detail</h2>
//       <p>ID: {id}</p>
//       <p>Name: {name}</p>
//       <p>Email: {email}</p>
//     </div>
//   );
// }


class EditContact extends React.Component {
    constructor(props) {
  super(props);

  // Contact from state (agar Link se aaya ho)
  const contactFromState = props.router.location.state?.contact;

  // Fallback: contacts array se find karo agar state missing hai
  const contactFromProps = props.contacts.find(
    (c) => c.id === props.router.params.id
  );

  const contact = contactFromState || contactFromProps || { id: "", name: "", email: "" };

  this.state = {
    id: contact.id,
    name: contact.name,
    email: contact.email,
  };


    //   constructor(props) {
    //     console.log("Router props:", props.router);

    //      super(props);
    //       const{id,name,email}=props.location.state.contact;
    //       this.state={
    //          id,
    //         name,
    //         email,
    //     };
    
      }

    
    update = (e) => {
        e.preventDefault();
        if (this.state.name === "" || this.state.email === "") {
            alert("All the fields are mandatory!");
            return;
        }
        this.props.updateContactHandler(this.state);
        this.setState({name:"",email:""})
        this.props.router.navigate("/");
    };
    render() {
        return (
            <div className="ui main">
                <h2>Edit Contact</h2>
                <form className="ui form" onSubmit={this.update}>
                    <div className="field">
                        <label>Name </label>
                        <input type="text" name="name" placeholder="Name" 
                        value={this.state.name}
                        onChange={(e) =>this.setState({name:e.target.value})} />
                        
                    </div>
                    <div className="field">
                        <label>Email </label>
                        <input type="text" name="email" placeholder="email"
                        value={this.state.email}
                        onChange={(e) =>this.setState({email:e.target.value})} />
                        
                    </div>
                   
                    <button className="ui button blue">update</button>
                     
                </form>
            </div>
        );
    
    }
}

export default withRouter(EditContact);