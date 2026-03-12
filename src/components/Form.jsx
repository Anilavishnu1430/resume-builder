import React, { useState } from 'react'
import { Stack } from '@mui/material'
import Steps from './Steps'
import Preview from './Preview'
import { Box } from '@mui/material'

function Form() {

  const [formData,setFormData] = useState({
    personalDetails:{
      fullName:"",
      jobTitle:"",
      location:""
    },
    contactDetails:{
      email:"",
      phoneNumber:"",
      github:"",
      linkedIn:"",
      portfolio:""
    },
    educationDetails:{
      course:"",
      college:"",
      university:"",
      year:""
    },
    professionalDetails:{
      job:"",
      company:"",
      location:"",
      duration:""
    },
    skill:[],
    summary:""
  })

  const [isFinished,setIsFinished] = React.useState(false)
  
  return (
    <div sx={{backgroundColor: "#DFDFDF"}}>
      <Box sx={{ backgroundColor: "#DFDFDF", minHeight: "100vh", p:5 }}>
      <Stack direction="row" spacing={4} sx={{ justifyContent:"space-around", alignItems:"center",}}>
        {
          isFinished ? 
          <Box>
          <Preview formData={formData} isFinished={isFinished}/>
        </Box>:
        <Stack direction='row'>
          <Box>
          <Steps formData={formData} setFormData={setFormData} setIsFinished={setIsFinished} />
        </Box>
        <Box>
          <Preview formData={formData} />
        </Box>

        </Stack>

        }
        
      </Stack>
      </Box>
    </div>
  )
}

export default Form
