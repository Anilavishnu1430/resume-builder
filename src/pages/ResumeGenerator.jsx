import { Box, Typography } from '@mui/material'
import React from 'react'
import { Button, Container } from '@mui/material'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import DescriptionIcon from '@mui/icons-material/Description';
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { Link } from 'react-router-dom';



const DemoPaper = styled(Paper)(({ theme }) => ({
  width: 500,
  height: 300,
  padding: theme.spacing(7),
  ...theme.typography.body2,
  textAlign: 'center',
}));

function ResumeGenerator() {
  return (
    <div>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          py: 6,
          backgroundColor: "#DFDFDF"
        }}
      >

        <Typography variant="h3" >
          Build Your Future Today
        </Typography>


        <Box
          sx={{
            p: 4,
            mb: 4,
          }}
        >
          <Container maxWidth="lg">
            <Stack direction="row" spacing={10} justifyContent="center">
              <DemoPaper square={false} sx={{ boxShadow: 5 }}>
                <DescriptionIcon sx={{ fontSize: 40, color: "blue", mb: 2 }} />
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Add your Information
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  Add pre-written examples to each section
                </Typography>
                <Typography >
                  Step 1
                </Typography>
              </DemoPaper>
              <DemoPaper square={false} sx={{ boxShadow: 5 }}>
                <PictureAsPdfIcon sx={{ fontSize: 40, color: "red", mb: 2 }} />
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Download Your Resume
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  Download and start applying
                </Typography>
                <Typography >
                  Step 2
                </Typography>
              </DemoPaper>
            </Stack>
          </Container>
        </Box>

        <Link to={'/form'}>
        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "#6a1b9a",
            "&:hover": { backgroundColor: "#4a148c" },
          }}
        >
          
          LET'S START
         
        </Button>
         </Link>
      </Box>

    </div>
  )
}

export default ResumeGenerator
