import { useState } from 'react';

const EmployeeForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!name || !role) return;
    onAdd({ name, role });
    setName('');
    setRole('');
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
};

export default EmployeeForm;
