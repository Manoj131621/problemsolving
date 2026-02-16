import { useState } from "react"

function App(){
  const [formData, setFormData] = useState({
    name:"",
    email:"",
  });
  const [users, setUsers] = useState([]);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  };
  const handleSubmit = (e) =>{
    e.preventDefault();
    setUsers([...users, formData])
    setFormData({name:"", email:""});
  }
  return(
    <div>
      <h2>UserForm</h2>
      <form onSubmit={handleSubmit}>
        <input name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="name"/>
        <input name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="email"></input>
        <button type="submit">Submit</button>
      </form>
      <h2>Table</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user,index)=>(
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App