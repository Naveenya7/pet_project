import { useEffect, useReducer, useState } from 'react';
import { employeeReducer, initialState } from './reducer/employeeReducer';
import { fetchEmployees, addEmployee, deleteEmployee } from './services/employeeApi';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import './App.css';

function App() {
  const [state, dispatch] = useReducer(employeeReducer, initialState);
  const [search, setSearch] = useState('');

  // Fetch employees (with search)
  useEffect(() => {
    const loadEmployees = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await fetchEmployees(search);
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err) {
        dispatch({ type: 'ERROR', payload: 'Failed to load employees' });
      }
    };

    loadEmployees();
  }, [search]);

  // Add employee
  const handleAdd = async (employee) => {
    try {
      const newEmployee = await addEmployee(employee);
      dispatch({ type: 'ADD_EMPLOYEE', payload: newEmployee });
    } catch {
      dispatch({ type: 'ERROR', payload: 'Failed to add employee' });
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      dispatch({ type: 'DELETE_EMPLOYEE', payload: id });
    } catch {
      dispatch({ type: 'ERROR', payload: 'Failed to delete employee' });
    }
  };

  return (
    <div className="container">
      <h2>Employee Management Portal</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search employee by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', marginBottom: '12px', padding: '8px' }}
      />

      {/* Add employee */}
      <EmployeeForm onAdd={handleAdd} />

      {/* Error */}
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}

      {/* List employees */}
      <EmployeeList
        employees={state.employees}
        loading={state.loading}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
