import { useState } from "react";

import { createDeployment }
from "../../api/deploymentApi";

import Sidebar from "../../components/Sidebar";

const Deployments = () => {

  const [data,setData] = useState({
    buildNumber:"",
    environment:"DEV",
    projectId:""
  });

  const handleSubmit = async()=>{

    await createDeployment(data);

    alert("Deployment Created");
  };

  return (
    <div style={{display:"flex"}}>

      <Sidebar/>

      <div style={{padding:"20px"}}>

        <h2>Create Deployment</h2>

        <input
          placeholder="Build Number"
          onChange={(e)=>
            setData({
              ...data,
              buildNumber:e.target.value
            })
          }
        />

        <input
          placeholder="Project Id"
          onChange={(e)=>
            setData({
              ...data,
              projectId:e.target.value
            })
          }
        />

        <select
          onChange={(e)=>
            setData({
              ...data,
              environment:e.target.value
            })
          }
        >
          <option>DEV</option>
          <option>QA</option>
          <option>PROD</option>
        </select>

        <button onClick={handleSubmit}>
          Deploy
        </button>

      </div>

    </div>
  );
};

export default Deployments;