import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import { Button, Stack } from '@mui/material';
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { addResumeHistoryAPI } from '../services/allAPIs';
import { FaDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';



const Root = styled('div')(({ theme }) => ({
  width: '100%',
  ...theme.typography.body2,
  color: (theme.vars || theme).palette.text.secondary,
  '& > :not(style) ~ :not(style)': {
    marginTop: theme.spacing(2),
  },
}));



function Preview({ formData, isFinished }) {
  console.log(isFinished);

  //to hold resume Id
  const [resumeId, setResumeId] = React.useState('')
  //Create a state to hold data from the child(edit)
  const [updatedData, setUpdatedData] = React.useState({})

  const [showOptions, setShowOptions] = useState(false);


  const handleDownloadResume = async () => {
    try {

      //to get the div content as pdf
      console.log(document.getElementById("result"));
      //to create canvas from the div
      //html2canvas library to take  a "screenshot" of a specific HTML element and convert it into a canvas element.
      const canvas = await html2canvas(document.getElementById("result"), { scale: 3 })
      console.log(canvas);//it returns promise
      //convert canvas to image using toDataURL
      const imgData = canvas.toDataURL('image/png');
      console.log(imgData);
      //PDF generation using jsPDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      //define width and height
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      //add image to pdf
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      //save the pdf
      pdf.save('resume.pdf')
      //get current date and time
      const timezone = new Date()
      console.log(timezone);
      //formated date and time
      const formatedDate = `${timezone.toLocaleDateString()} ,  ${timezone.toLocaleTimeString()}`
      console.log(formatedDate);

      //API CALL
      const response = await addResumeHistoryAPI({ ...formData, imgData, formatedDate })
      console.log(response);
      setResumeId(response?.data?.id)
      setShowOptions(true)
    }

    catch (err) {
      console.log(err);
    }
  }
  console.log(resumeId);

  //2.create a callback function to access the updated data
  const onUpdatedData = (data) => {
    setUpdatedData(data)//state updated value assigned 
  }
  console.log(updatedData);


  return (
    <div>
      {
        isFinished &&
        <Stack direction="row" alignItems="center" justifyContent='space-evenly'>
          <Button onClick={handleDownloadResume}><FaDownload size={24} />Download</Button>
          {showOptions && (
            <>
              <Edit resumeId={resumeId} onUpdate={onUpdatedData} />

              <Link to={'/history'}>
                <Button><FaHistory size={24} />History</Button>
              </Link>
            </>
          )}

        </Stack>
      }

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 540,
            height: 520,
            p: 3,
          },
        }}
      >

        <Paper id="result" elevation={3} sx={{ p: 3, borderRadius: 2, boxShadow: 2, minWidth: 200, height: 380, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold">
            {updatedData && updatedData?.personalDetails?.fullName ? updatedData.personalDetails.fullName : formData.personalDetails.fullName ? formData.personalDetails.fullName : "FullName"}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {updatedData && updatedData?.personalDetails?.jobTitle ? updatedData.personalDetails.jobTitle : formData.personalDetails.jobTitle ? formData.personalDetails.jobTitle : "Job Title"}
          </Typography>
          <Typography variant="body1">
            {updatedData && updatedData?.contactDetails?.phoneNumber ? updatedData.contactDetails.phoneNumber : formData.contactDetails.phoneNumber ? formData.contactDetails.phoneNumber : "phoneNumber"}
            | {updatedData && updatedData?.contactDetails?.email ? updatedData.contactDetails.email : formData.contactDetails.email ? formData.contactDetails.email : "Email"}
            | {updatedData && updatedData?.personalDetails?.location ? updatedData.personalDetails.location : formData.personalDetails.location ? formData.personalDetails.location : "Location"}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
              mb: 2,
            }}
          >
            <Link href="#" underline="hover">{updatedData && updatedData?.contactDetails?.github ? updatedData.contactDetails.github : formData.contactDetails.github ? formData.contactDetails.github : "Github"}</Link>|
            <Link href="#" underline="hover">{updatedData && updatedData?.contactDetails?.linkedIn ? updatedData.contactDetails.linkedIn : formData.contactDetails.linkedIn ? formData.contactDetails.linkedIn : "LinkedIn"}</Link>|
            <Link href="#" underline="hover">{updatedData && updatedData?.contactDetails?.portfolio ? updatedData.contactDetails.portfolio : formData.contactDetails.portfolio ? formData.contactDetails.portfolio : "Portfolio"}</Link>
          </Box>

          <Root>
            <Divider>Summary</Divider>
            <Typography sx={{ mt: 2 }}>
              {updatedData && updatedData?.summary ? updatedData.summary : formData.summary ? formData.summary : "summary"}


            </Typography>
            <Divider>Education</Divider>
            <Typography sx={{ mt: 2 }}>
              {updatedData && updatedData?.educationDetails?.course ? updatedData.educationDetails.course : formData.educationDetails.course ? formData.educationDetails.course : "course"} -
              {updatedData && updatedData?.educationDetails?.college ? updatedData.educationDetails.college : formData.educationDetails.college ? formData.educationDetails.college : "college"} -
              {updatedData && updatedData?.educationDetails?.university ? updatedData.educationDetails.university : formData.educationDetails.university ? formData.educationDetails.university : "university"} -
              {updatedData && updatedData?.educationDetails?.year ? updatedData.educationDetails.year : formData.educationDetails.year ? formData.educationDetails.year : "year"}
            </Typography>
            <Divider>Professional Experience</Divider>
            <Typography sx={{ mt: 2 }}>
              {updatedData && updatedData?.professionalDetails?.job ? updatedData.professionalDetails.job : formData.professionalDetails.job ? formData.professionalDetails.job : "job"} -
              {updatedData && updatedData?.professionalDetails?.company ? updatedData.professionalDetails.company : formData.professionalDetails.company ? formData.professionalDetails.company : "company"} -
              {updatedData && updatedData?.professionalDetails?.location ? updatedData.professionalDetails.location : formData.professionalDetails.location ? formData.professionalDetails.location : "location"} -
              {updatedData && updatedData?.professionalDetails?.duration ? updatedData.professionalDetails.duration : formData.professionalDetails.duration ? formData.professionalDetails.duration : "duration"}
            </Typography>
            <Divider>Skills</Divider>
            <Box display="flex" flexWrap="wrap" gap={2} justifyContent="center" alignItems="center">
              <Stack
                direction="row"
                justifyContent="center"
                flexWrap="wrap"
                spacing={1}
              >
                {updatedData && updatedData?.skill?.length > 0
                  ? updatedData.skill.map((item, index) => (
                    <Button key={index} variant="contained">
                      {item}
                    </Button>
                  ))
                  : formData.skill.length > 0
                    ? formData.skill.map((item, index) => (
                      <Button key={index} variant="contained">
                        {item}
                      </Button>
                    ))
                    : (
                      <>
                        <Button variant="contained">React</Button>
                        <Button variant="contained">Node</Button>
                        <Button variant="contained">MongoDB</Button>
                      </>
                    )
                }
              </Stack>
            </Box>
          </Root>

        </Paper>
      </Box>
    </div>
  )
}

export default Preview
