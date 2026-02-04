const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/employees.json');

const readData = (callback) => {
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) return callback(err);
    callback(null, JSON.parse(data));
  });
};

const writeData = (data, callback) => {
  fs.writeFile(filePath, JSON.stringify(data, null, 2), callback);
};

// GET all employees (with optional search)
const getEmployees = (req, res) => {
  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }

    const search = req.query.search;
    if (search) {
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(search.toLowerCase())
      );
      return res.json(filtered);
    }

    res.json(employees);
  });
};

// GET employee by ID
const getEmployeeById = (req, res) => {
  const id = Number(req.params.id);

  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }

    const employee = employees.find(emp => emp.id === id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(employee);
  });
};

// ADD employee
const addEmployee = (req, res) => {
  const { name, role } = req.body;

  if (!name || !role) {
    return res.status(400).json({ message: 'Name and role are required' });
  }

  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }

    const newEmployee = {
      id: Date.now(),
      name,
      role
    };

    employees.push(newEmployee);

    writeData(employees, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to save data' });
      }
      res.status(201).json(newEmployee);
    });
  });
};

// UPDATE employee
const updateEmployee = (req, res) => {
  const id = Number(req.params.id);
  const { name, role } = req.body;

  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }

    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    employees[index] = {
      ...employees[index],
      name: name ?? employees[index].name,
      role: role ?? employees[index].role
    };

    writeData(employees, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to save data' });
      }
      res.json(employees[index]);
    });
  });
};

// DELETE employee
const deleteEmployee = (req, res) => {
  const id = Number(req.params.id);

  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }

    const filtered = employees.filter(emp => emp.id !== id);

    writeData(filtered, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to save data' });
      }
      res.json({ message: 'Employee deleted successfully' });
    });
  });
};

// GET employee count
const getEmployeeCount = (req, res) => {
  readData((err, employees) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read data' });
    }
    res.json({ count: employees.length });
  });
};

module.exports = {
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeCount
};
