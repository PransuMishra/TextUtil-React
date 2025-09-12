import React, { useState } from 'react';

export default function About(props) {

   
    // const [myStyle, setMyStyle] = useState({
    //     color: 'black',
    //     backgroundColor: 'white'
    // }); 

    let myStyle = {
        color : props.mode === 'dark'?'white':'#042743', 
        backgroundColor : props.mode === 'dark'?'rgb(36 74 104)':'white',
    }


    
    return (
    <>
    <div className="container" style={{color : props.mode === 'dark'?'white':'#042743'}}>
        <h2 className="my-3">About Us</h2>
            <div className="accordion" id="accordionExample">
        <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
            <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
              <strong> Analyze Your Text </strong>
            </button>
            </h2>
            <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
            <div className="accordion-body">
                Our text analyzer helps you quickly count words, characters, and spaces in real-time. 
                Whether you’re preparing assignments, articles, or professional documents, it ensures 
                your writing stays clear, concise, and well-structured.
            </div>
            </div>
        </div>
        <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
               <strong>Free to Use</strong> 
            </button>
            </h2>
            <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
            <div className="accordion-body">
                No subscriptions, no hidden fees—this tool is absolutely free for everyone. With a simple and 
                clean interface, you can instantly start analyzing your text without signing up or downloading 
                anything.
            </div>
            </div>
        </div>
        <div className="accordion-item" style={myStyle}>
            <h2 className="accordion-header">
            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
              <strong>Browser Compatible</strong>
            </button>
            </h2>
            <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
            <div className="accordion-body"> 
                Enjoy a seamless experience across all modern browsers like Chrome, Firefox, Edge, and Safari. 
                Our tool is fully responsive and optimized, so you can use it from your desktop, laptop, or even 
                mobile browser without any issues.
            </div>
            </div>
        </div>
        </div>
        {/* <div className='container my-3'>
            <button onClick={toggleStyle} type="button" className="btn btn-primary">{btnText}</button>
        </div> */}
    </div>
    </>
  );
}
