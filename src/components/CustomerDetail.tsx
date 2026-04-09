import { useCustomerDetail } from '../api/hooks';

export function CustomerDetail(){
     const {data, isLoading, isError, error, refetch} = useCustomerDetail();

     if(isLoading) {
        return <div>loading...</div>
     }
     if(isError){
     return <div>{error.message}</div>
     }

     return (
        <div>
            <h1>Customer Directory</h1>
            <button onClick={() => refetch()}>Refresh Data</button>
            
            <ul>
                {data?.map((customer: any) => (
                <li key={customer.id}>
                    {customer}
                </li>
                ))}
            </ul>
        </div>
     )
}