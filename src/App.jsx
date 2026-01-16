import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {


const [formdata, setFormdata] = useState({
    firstname: "",
    lastname: "",
    email: "",
    streetaddress: "",
    streetaddress2: "",
    city: "",
    state: "",
    zip: "",
    Numbere: "",
    Byphone: "",
    Byemail: "",
    authorizedtoworkyes: "",
    authorizedtoworkno: "",
    relocate:"",
    linkedin: "",
    twitter: "",
    anythingelse: "",
    joblocation: "",
    terms: "",
  });


 function changehandler(e) {
    const { name, value, checked, type } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    
  }

  function sumithandler(e) {
    e.preventDefault();
    console.log(formdata);
  
  }

  return (
    <div>
       <form  onSubmit={sumithandler}>
        <h2>Job Application Form  </h2>
        <label htmlFor="firstname">FirstName</label>
        <input type="text" id="firstname"  name="firstname" placeholder="Dhruv"   value={formdata.firstname}
        onChange={changehandler}
         />
        {/* ----------------------------------------------------------------------------------- */}
        <br />
        <label htmlFor="lastname">LastName</label>
        <input type="text" id="lastname" name="lastname" placeholder="gupta" value={formdata.lastname} onChange={changehandler} />
        {/* ---------------------------------------------------------------------------------------------- */}
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder='dhruvg646@gmail.com' value={formdata.email} onChange={changehandler} />
        <br />
        {/* ----------------------------------------------------------------------------------------------- */}
         <label htmlFor="streetaddress">Street address</label>
        <input type="text" id="streetaddress" name="streetaddress" placeholder="panchvati colony" value={formdata.streetaddress} onChange={changehandler} />
        <br />
           <label htmlFor="streetaddress2">Street address2</label>
        <input type="text" id="streetaddress2" name="streetaddress2" placeholder="near light house" value={formdata.streetaddress2} onChange={changehandler} />
        <br />
        <label htmlFor="city">City</label>
        <input type="text" id="city" name="city" placeholder="gwalior" value={formdata.city} onChange={changehandler} />
        <br />
        <label htmlFor="state">State / Province</label>
        <input type="text" id="state" name="state" placeholder="Madhya pradesh" value={formdata.state} onChange={changehandler} />
        <br />
        <label htmlFor="zip">ZIP / Postal code</label>
        <input type="text" id="zip" name="zip" placeholder="474001" value={formdata.zip} onChange={changehandler} />
        <br />
        <label htmlFor="Number">Phone Number</label>
        <input type="text" id="Number" name="Number" placeholder="7970160070" value={formdata.Number} onChange={changehandler} />
        <br />
          <label htmlFor="preferred-contact">What is preferred way of contact</label>
          <label htmlFor="Byemail">   <input type="checkbox" name="Byemail" id="Byemail"  onChange={changehandler} /> Byemail</label>
           <label htmlFor="Byphone">   <input type="checkbox" name="Byphone" id="Byphone" onChange={changehandler} /> Byphone</label>
       <br />
          <label htmlFor="authorizedtowork">Are you legally authorized to work in the india</label>
           <label htmlFor="authorizedtoworkyes">   <input type="checkbox" name="authorizedtoworkyes" id="authorizedtowork" value="" onChange={changehandler} /> Yes</label>
          <label htmlFor="authorizedtoworkno">   <input type="checkbox" name="authorizedtoworkno" id="authorizedtoworkno" value="" onChange={changehandler} /> No</label>
        <br />
        <label htmlFor="relocate">Are you willing to relocate for this job</label>
        <select name="relocate" id="relocate" value={formdata.relocate} onChange={changehandler}>
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
        <br />
        <label htmlFor="linkedin"> LinkedIn profile url </label>
        <input type="text" id="linkedin" name="linkedin" placeholder='www.linkedin.com/in/dhruv-gupta-04b762286' value={formdata.linkedin} onChange={changehandler} />
        <br />
        <label htmlFor="twitter"> Twitter profile url </label>
        <input type="text" id="twitter" name="twitter" placeholder='www.twitter.com/dhruv-gupta' value={formdata.twitter} onChange={changehandler} />
        <br />
         <label htmlFor="anything-else">anything else you would like us to know about you?</label>
        <input type="text" id="anything-else" name="anythingelse" placeholder='About Company profile' value={formdata.anythingelse} onChange={changehandler} />
        <br />
        <label htmlFor="job-location">Preferred Job Location</label>
        <select id="job-location" name="joblocation" value={formdata.joblocation} onChange={changehandler}>
          <option value="">Select</option>
          <option value="bangalore">Bangalore</option>
          <option value="chennai">Chennai</option>
          <option value="hyderabad">Hyderabad</option>
          <option value="mumbai">Mumbai</option>
          <option value="pune">Pune</option>
        </select>
        <br />
        <label htmlFor="terms">
          <input type="checkbox" id="terms"  />
          I agree to the terms and conditions
        </label>
        <br /> 
        <button type="submit">Submit</button> 
       </form >
    </div>
  )
}

export default App
