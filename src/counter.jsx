import React, { useState } from 'react';

function Attendance() {
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);

  // 1. Reset Present oo keliya
  const resetPresent = () => {
    setPresent(0);
  };

  // 2. Reset Absent oo keliya
  const resetAbsent = () => {
    setAbsent(0);
  };

  // 3. Reset All (Labadaba eber ka dhigaya)
  const resetAll = () => {
    setPresent(0);
    setAbsent(0);
  };

  return (
    <div>
      <h1>Attendance System</h1>

      <h2>Present: {present}</h2>
      <h2>Absent: {absent}</h2>

      {/* Button-yada Present */}
      <button onClick={() => setPresent(present + 1)}>
        Add Present
      </button>
      <button onClick={resetPresent}>
        Reset Present
      </button>

      <br /><br />

      {/* Button-yada Absent */}
      <button onClick={() => setAbsent(absent + 1)}>
        Add Absent
      </button>
      <button onClick={resetAbsent}>
        Reset Absent
      </button>

      <br /><br />

      {/* Button-ka Guud */}
      <button onClick={resetAll}>
        Reset All
      </button>

      <h3>Total Students: {present + absent}</h3>
    </div>
  );
}

export default Attendance;