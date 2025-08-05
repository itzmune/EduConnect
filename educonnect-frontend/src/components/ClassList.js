import React, { useEffect, useState } from 'react';
import api from '../services/api';

function ClassList() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    api.get('/classes').then(res => setClasses(res.data));
  }, []);

  return (
    <div>
      <h2>Class List</h2>
      <ul>
        {classes.map(cls => <li key={cls.id}>{cls.name}</li>)}
      </ul>
    </div>
  );
}

export default ClassList;
