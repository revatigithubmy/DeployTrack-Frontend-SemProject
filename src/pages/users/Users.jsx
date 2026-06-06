import { useEffect, useState } from "react";

import { getUsers } from "../../api/userApi";

import Sidebar from "../../components/Sidebar";

const Users = () => {

  const [users,setUsers] = useState([]);

  useEffect(()=>{
    loadUsers();
  },[]);

  const loadUsers = async()=>{

    const res = await getUsers();

    setUsers(res.data);
  };

  return (
    <div style={{display:"flex"}}>

      <Sidebar/>

      <div style={{padding:"20px"}}>

        <h2>Users</h2>

        {
          users.map((user)=>(
            <div key={user.id}>

              <h4>{user.name}</h4>

              <p>{user.email}</p>

              <p>{user.role?.name}</p>

            </div>
          ))
        }

      </div>

    </div>
  );
};

export default Users;