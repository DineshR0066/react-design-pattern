import  {apiClient}  from './client'; // Your Axios instance

export const fetchCustomerDetails = async () => {
  const { data } = await apiClient.get('/users/all-category');
  return data;
};

export const loginCred = async (credentials) => {
    const {data} = await apiClient.post("auth/login", credentials);
    return data;
};