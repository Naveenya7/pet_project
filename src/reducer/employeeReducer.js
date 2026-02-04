export const initialState = {
  employees: [],
  loading: false,
  error: null
};

export const employeeReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true };

    case 'FETCH_SUCCESS':
      return { employees: action.payload, loading: false, error: null };

    case 'ADD_EMPLOYEE':
      return {
        ...state,
        employees: [...state.employees, action.payload]
      };

    case 'DELETE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload)
      };

    case 'ERROR':
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
