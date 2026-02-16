import { useEffect, useState } from "react"

function App(){
    const [users, setUsers] = useState([])
    const fetchData = async() => {
        try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if(!response.ok) throw new Error('Network response is not ok')
        const data=await response.json()
        setUsers(data)
        }catch(error){
            console.log('Fetchin Data Error',error)
        }
    }
    useEffect(()=>{
        fetchData();
    },[])
    return(
        <div style={{
            display:'flex',
            flexDirection:'column',
            alignItems:"center",
            justifyContent:'center'
        }}>
            <h1>
                Sample Table
            </h1>
            {
                users.length > 0 ?
                ( 
                    <table border="1" cellPadding="10" style={{borderCollapse:"collapse"}}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.map(user=>(
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                ): (
                    <p>Error loading data</p>
                )
            }
        </div>
    )
}

export default App