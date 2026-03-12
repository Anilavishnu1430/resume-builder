
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { MdEdit } from "react-icons/md";
import { TextField } from '@mui/material';
import Stack from "@mui/material/Stack";
import { getAResumeHistoryAPI, updateResumeHistoryAPI } from '../services/allAPIs';
import CancelIcon from '@mui/icons-material/Cancel';
import Swal from 'sweetalert2'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight: '80vh', 
  overflowY: 'auto',
};

function Edit({ resumeId,onUpdate }) {
  console.log(resumeId);
  
  const [formData,setFormData] = React.useState({
      id:"",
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

  
  const [inputSkill,setInputSkill]=React.useState('')
  
    const skillAdd=(sk)=>{
      
      if(formData.skill.includes(sk)){
        alert("Skill already exit")
      }
      else{
        setFormData(data=>({...data,skill:[...data.skill,sk]}))
      }
    }
  
    const removeSkill=(sk)=>{
      setFormData(data=>({...data,skill:data.skill.filter(item=>item!=sk)}))
    }



  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getResume=async()=>{
    console.log("inside edit");
    try{
      const response = await getAResumeHistoryAPI(resumeId)
      console.log(response);
      setFormData(response.data)
    }
    catch(err){
      console.log(err);
      
    }
  }

  const handleUpdate=async()=>{
    try{
      const response=await updateResumeHistoryAPI(resumeId,formData)
      console.log(response);
      onUpdate(response.data)
      Swal.fire({
      title: "Good job!",
      text: "Resume successfully Updated!",
      icon: "success"
    })
      handleClose()
    }
    catch(err){
      console.log(err);
      
    }
  }


  
  React.useEffect(()=>{
    if(resumeId){
      getResume();
    }
  },[resumeId])

  return (
    <div>
      <Button onClick={handleOpen}><MdEdit size={24}/>Edit</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>

  <Typography variant="h6">
    Edit Details
  </Typography>

  {/* Personal Details */}
  <div>
    <h3>Personal Details</h3>
    <div className="d-flex row p-3">
      <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,fullName:e.target.value}})} value={formData?.personalDetails?.fullName || ""} label="Full Name" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,jobTitle:e.target.value}})} value={formData?.personalDetails?.jobTitle || ""} label="Job Title" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,location:e.target.value}})} value={formData?.personalDetails?.location || ""} label="Location" variant="standard" />
    </div>
  </div>

  {/* Contact Details */}
  <div>
    <h3>Contact Details</h3>
    <div className="d-flex row p-3">
      <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,email:e.target.value}})} value={formData?.contactDetails?.email || ""} label="Email" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,phoneNumber:e.target.value}})} value={formData?.contactDetails?.phoneNumber || ""} label="Phone Number" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,github:e.target.value}})} value={formData?.contactDetails?.github || ""} label="Github Profile Link" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,linkedIn:e.target.value}})} value={formData?.contactDetails?.linkedIn || ""} label="LinkedIn Profile Link" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,portfolio:e.target.value}})} value={formData?.contactDetails?.portfolio || ""} label="Portfolio Link" variant="standard" />
    </div>
  </div>

  {/* Education Details */}
  <div>
    <h3>Education Details</h3>
    <div className="d-flex row p-3">
      <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,course:e.target.value}})} value={formData?.educationDetails?.course || ""} label="Course Name" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,college:e.target.value}})} value={formData?.educationDetails?.college || ""} label="College Name" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,university:e.target.value}})} value={formData?.educationDetails?.university || ""} label="University" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,year:e.target.value}})} value={formData?.educationDetails?.year || ""} label="Year of Passout" variant="standard" />
    </div>
  </div>

  {/* Professional Details */}
  <div>
    <h3>Professional Details</h3>
    <div className="d-flex row p-3">
      <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,job:e.target.value}})} value={formData?.professionalDetails?.job || ""} label="Job or Internship" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,company:e.target.value}})} value={formData?.professionalDetails?.company || ""} label="Company Name" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,location:e.target.value}})} value={formData?.professionalDetails?.location || ""} label="Location" variant="standard" />
      <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,duration:e.target.value}})} value={formData?.professionalDetails?.duration || ""} label="Duration" variant="standard" />
    </div>
  </div>

  {/* Skills */}
  <div>
    <h3>Skills</h3>

    <Box sx={{ width: "100%" }}>
      <Stack spacing={2}>
        <TextField onChange={(e)=>setInputSkill(e.target.value)} value={inputSkill} label="Add Skill" variant="standard" />
        <Button  onClick={()=>skillAdd(inputSkill)} variant="text" sx={{ maxWidth: "40px" }}>
          Add
        </Button>
      </Stack>

      <div>
        <h5>Selected :</h5>
        <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            {
              formData?.skill?.map((item,index)=>(
                <Button key={index} onClick={()=>removeSkill(item)}>{item} <CancelIcon sx={{ fontSize: 25, color: "#c50707" }} /></Button>
              ))
            }

          </Stack>
      </div>
    </Box>
  </div>

  {/* Professional Summary */}
  <div>
    <h3 className="mt-3">Professional Summary</h3>
    <div className="d-flex row p-3">
      <TextField
        label="Write a short summary of yourself"
        multiline
        rows={4}
        variant="standard" onChange={(e)=>setFormData({...formData,summary:e.target.value})} value={formData?.summary || ""}
      />
    </div>
  </div>

  <Button onClick={handleUpdate} variant="contained">
    Update
  </Button>

</Box>
      </Modal>


    </div>
  )
}

export default Edit
