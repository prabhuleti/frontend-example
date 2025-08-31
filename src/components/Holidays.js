import React, { useEffect, useState } from 'react';
import LeaveService from '../service/LeaveService';

function Holidays() {
  const [holidays, setHolidays] = useState([]);
  const service = LeaveService();

  useEffect(() => {
    service.getHolidays().then(res => setHolidays(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Public Holidays</h2>
      <ul className="list-group">
        {holidays.map((h, i) => (
          <li key={i} className="list-group-item">{h.date} - {h.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Holidays;
