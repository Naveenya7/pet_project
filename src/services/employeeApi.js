const API_URL = 'http://localhost:5000/employees';

export const fetchEmployees = async (search = '') => {
  const url = search ? `${API_URL}?search=${search}` : API_URL;
  const res = await fetch(url);
  return res.json();
};

export const addEmployee = async (employee) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee),
  });
  return res.json();
};

export const deleteEmployee = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
};
