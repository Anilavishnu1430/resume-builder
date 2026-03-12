import React from 'react'
import { Paper, Typography } from '@mui/material';
import { Button } from '@mui/material'
import { useEffect, useState } from 'react'
import { deleteResumeHistoryAPI, getResumeHistoryAPI } from '../services/allAPIs';
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";


function History() {
  const [historyArray, sethistoryarray] = useState([])

  const getAllHistory = async () => {
    try {
      const response = await getResumeHistoryAPI()
      console.log(response)
      sethistoryarray(response?.data)
    }
    catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    getAllHistory()
  }, [])

  console.log(historyArray);

  const handleDelete=async(id)=>{
    console.log(id);
    
    try{
      const response = await deleteResumeHistoryAPI(id)
      console.log(response);
      getAllHistory();
    }
    catch(err){
      console.log(err);
    }
  }

  return (
    <div style={{ backgroundColor: "#DFDFDF" }}>
       <Link to={'/form'}>
          <Button><IoMdArrowRoundBack />Back</Button>
      </Link>
      <Typography variant="h4" fontWeight="bold" gutterBottom
        sx={{
          backgroundColor: "#DFDFDF",
          textAlign: "center",
          marginBottom: 0,
          padding: 5
        }}
      >
        Resume Downloaded History
      </Typography>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "center", padding: "40px", backgroundColor: "#DFDFDF" }}>
        {
        historyArray.length > 0 ?
            historyArray.map((item,index) => (
              <Paper key={item.id || index} style={{ padding: "10px", margin: "30px", marginLeft: "40px" }}>
                <Button onClick={()=>handleDelete(item.id)} color="error" variant="outlined"><MdDelete size={24} color="red" /></Button>
                <p>{item.formatedDate}</p>
                <img src={item.imgData} width={'400px'}></img>
              </Paper>

            ))
            : ""
        }
      </div>
    </div>
  )
}

export default History
