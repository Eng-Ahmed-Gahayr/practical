import React from "react";

function Side(props) {
    return (
        <>
          {/* Halkan ayaa dib loogu soo celiyay div-kii wata style-ka */}
          <div style={{ backgroundColor: 'red', padding: '10px', width: '250px', color: 'white', textAlign: 'center', height: '400px' }}>
              <h1 style={{ margin: '0', color: 'white' }}>Side</h1>
              <h2>Hello, {props.fullname}</h2>
              <p>Age: {props.age}</p>
              <p>Phone: {props.phone}</p>
          </div>
        </>
    );
}

export default Side;