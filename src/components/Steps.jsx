import * as React from 'react';
import { Box } from '@mui/material';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/material'
import { TextField } from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

function Steps({formData,setFormData,setIsFinished}) {
  console.log(formData);
  

  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const Suggestions = ['React','Angular','Express','NodeJs','MongoDB']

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

  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
        // find the first step that has been completed
        steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setCompleted({
      ...completed,
      [activeStep]: true,
    });
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const renderStepContent = (steps) => {
    switch (steps) {

      case 1: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Personal Details</Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <TextField error = {formData.personalDetails.fullName == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,fullName:e.target.value}})} value={formData.personalDetails.fullName || ""} id="outlined-basic" label="FullName" variant="outlined" />
            <TextField error = {formData.personalDetails.jobTitle == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,jobTitle:e.target.value}})} value={formData.personalDetails.jobTitle || ""} id="outlined-basic" label="Job Title" variant="outlined" />
            <TextField error = {formData.personalDetails.location == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,location:e.target.value}})} value={formData.personalDetails.location || ""} id="outlined-basic" label="Location" variant="outlined" />
          </Stack>
        </Box>

      )
      case 2: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Contact Details</Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <TextField error = {formData.contactDetails.email == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,email:e.target.value}})} value={formData.contactDetails.email || ""} id="outlined-basic" label="Email" variant="outlined" />
            <TextField error = {formData.contactDetails.phoneNumber == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,phoneNumber:e.target.value}})} value={formData.contactDetails.phoneNumber || ""} id="outlined-basic" label="Phone Number" variant="outlined" />
            <TextField error = {formData.contactDetails.github == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,github:e.target.value}})} value={formData.contactDetails.github || ""} id="outlined-basic" label="Github Profile Link" variant="outlined" />
            <TextField error = {formData.contactDetails.linkedIn == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,linkedIn:e.target.value}})} value={formData.contactDetails.linkedIn || ""} id="outlined-basic" label="LinkedIn Profile Link" variant="outlined" />
            <TextField error = {formData.contactDetails.portfolio == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,portfolio:e.target.value}})} value={formData.contactDetails.portfolio || ""} id="outlined-basic" label="Portfolio Link" variant="outlined" />
          </Stack>
        </Box>
      )
      case 3: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Educational Details</Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <TextField error = {formData.educationDetails.course == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,course:e.target.value}})} value={formData.educationDetails.course || ""} id="outlined-basic" label="Course Name" variant="outlined" />
            <TextField error = {formData.educationDetails.college == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,college:e.target.value}})} value={formData.educationDetails.college || ""} id="outlined-basic" label="College Name" variant="outlined" />
            <TextField error = {formData.educationDetails.university == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,university:e.target.value}})} value={formData.educationDetails.university || ""} id="outlined-basic" label="University" variant="outlined" />
            <TextField error = {formData.educationDetails.year == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,educationDetails:{...formData.educationDetails,year:e.target.value}})} value={formData.educationDetails.year || ""} id="outlined-basic" label="Year of Passout" variant="outlined" />
          </Stack>
        </Box>
      )
      case 4: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Professional Details</Typography>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <TextField error = {formData.professionalDetails.job == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,job:e.target.value}})} value={formData.professionalDetails.job || ""} id="outlined-basic" label="Job or Internship" variant="outlined" />
            <TextField error = {formData.professionalDetails.company == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,company:e.target.value}})} value={formData.professionalDetails.company || ""} id="outlined-basic" label="Company Name" variant="outlined" />
            <TextField error = {formData.professionalDetails.location == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,location:e.target.value}})} value={formData.professionalDetails.location || ""} id="outlined-basic" label="Location" variant="outlined" />
            <TextField error = {formData.professionalDetails.duration == ""} helperText="* please fill the form" onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,duration:e.target.value}})} value={formData.professionalDetails.duration || ""} id="outlined-basic" label="Duration" variant="outlined" />
          </Stack>
        </Box>
      )
      case 5: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Skills</Typography>
          <Stack direction="row" spacing={2} sx={{ padding: '20px',  }}>
            <TextField error = {formData.skill == ""} helperText="* please fill the form" onChange={(e)=>setInputSkill(e.target.value)} value={inputSkill} id="outlined-basic" label="Add Skill" variant="outlined" />
            <Button variant="contained" onClick={()=>skillAdd(inputSkill)} color="primary">ADD</Button>
          </Stack>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <Typography variant='h4'>Suggestions</Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
              {Suggestions.map(item=>(<Button onClick={()=>skillAdd(item)} variant='contained'>{item}</Button>))}
              
            </Box>

          </Stack>
          <Stack direction="column" spacing={2} sx={{ padding: '20px' }}>
            <Typography variant='h4'>Added Skills</Typography>
            <Box display="flex" flexWrap="wrap" gap={2}>
            {
              formData.skill.map(item=>(
                <Button onClick={()=>removeSkill(item)}>{item} <CancelIcon sx={{ fontSize: 25, color: "#c50707" }} /></Button>
              ))
            }
            </Box>

          </Stack>
        </Box>
      )
      case 6: return (
        <Box sx={{ mt:5 }}>
          <Typography variant='h4'>Professional Summary</Typography>
          <Typography sx={{ mt:2}}>Write a short summary of yourself</Typography>
          <Stack direction="column" spacing={2} sx={{ pt:3,pb:4 }}>
            <TextareaAutosize onChange={(e)=>setFormData({...formData,summary:e.target.value || ""})} value={formData.summary}
              maxRows={4}
              aria-label="maximum height"
              placeholder="Maximum 4 rows"
              style={{ width: 650 }}
            />
          </Stack>
        </Box>
      )
      default: return (
        'Null'
      )
    }
  }

  const handleAddResume=async()=>{
    try{
        const response = await addResumeAPI(formData)
        console.log(response);
        if(response.status===201){
          Swal.fire({
            title: 'Good Job!',
            icon: 'success',
            text:'data successfully added'
          })
          setIsFinished(true)
        }
        else{
          Swal.fire({
            title: 'Bad Luck!',
            icon: 'error',
            text:'somthing not corect'
          })
        }
    }
    catch(err){
      console.log(err);
      
    }
  }
  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper nonLinear activeStep={activeStep}>
          {steps.map((label, index) => (
            <Step key={label} completed={completed[index]}>
              <StepButton color="inherit" onClick={handleStep(index)}>
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>
        <div>
          {allStepsCompleted() ? (
            <React.Fragment>
              <Typography sx={{ mt: 2, mb: 1 }}>
                All steps completed - you&apos;re finished
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                <Box sx={{ flex: '1 1 auto' }} />
                <Button onClick={handleReset}>Reset</Button>
              </Box>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <div sx={{ mt: 2, mb: 1, py: 1 }}>
                {
                  renderStepContent(activeStep + 1)
                }
                {/* Step {activeStep + 1}  */}
              </div>
              <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                <Button
                  color="inherit"
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  sx={{ mr: 1 }}
                >
                  Back
                </Button>
                <Box sx={{ flex: '1 1 auto' }} />

                {activeStep !== steps.length &&
                  (completed[activeStep] ? (
                    <Typography variant="caption" sx={{ display: 'inline-block' }}>
                      Step {activeStep + 1} already completed
                    </Typography>
                  ) : (
                    <div >
                      {activeStep === steps.length - 1
                        ? <Button onClick={handleAddResume} sx={{ mr: 1 }}>
                          Finish
                        </Button>
                        : <Button onClick={handleNext} sx={{ mr: 1 }}>
                          Next
                        </Button>}
                    </div>
                  ))}
              </Box>
            </React.Fragment>
          )}
        </div>
      </Box>
    </div>
  )
}

export default Steps
