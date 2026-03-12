import React from 'react'
import { Box, Typography, Button, Rating } from "@mui/material";
import { Container, Paper, Stack } from "@mui/material";
import { Link } from 'react-router-dom';


function LandingPage() {
  return (
    <div>
      <Box
        sx={{
          minHeight: "400px",
          backgroundImage: "url('https://www.shutterstock.com/image-photo/business-performance-monitoring-concept-businessman-260nw-2261953641.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          p: 4,
        }}
      >
        <Typography variant="h3">
          Build Your Future Today
        </Typography>
        <Typography variant="h6">
          Showcase your skills with a professional resume that stands out.
        </Typography>
        <Link to={'/resume'}>
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "#6a1b9a",
            "&:hover": { backgroundColor: "#4a148c" },
          }}
        >
          MAKE YOUR RESUME
        </Button>
        </Link>
      </Box>

      <Box sx={{ backgroundColor: "#f9f9f9", py: 6 }}>
        <Typography variant="h3" sx={{ textAlign: "center", pb: 6 }}>Tools</Typography>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 4,
            }}
          >
            <Stack spacing={3} sx={{ flex: 1 }}>
              <Box>
                <Typography variant="h6">Resume</Typography>
                <Typography>
                  Create unlimited new resumes and easily edit them afterwards.
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6">Cover Letters</Typography>
                <Typography >
                  Easily write professional cover letters.
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6">Jobs</Typography>
                <Typography>
                  Automatically receive new and relevant job postings.
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6">Applications</Typography>
                <Typography>
                  Effortlessly manage and track your job applications in an organized manner.
                </Typography>
              </Box>
            </Stack>


            <Box
              component="img"
              src="https://cdn.gotresumebuilder.com/Content/Images/v3/hero_resume_1.png"
              sx={{
                flex: 1,
                maxWidth: "600px",
              }}
            >
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        component="img"
        src="https://cms-assets.themuse.com/media/lead/common-interview-questions.png"
        sx={{
          maxWidth: "100%",
        }}
      >
      </Box>

      <Box sx={{ backgroundColor: "#f9f9f9", py: 6 }}>
        <Container maxWidth="lg">

          <Stack spacing={2} alignItems="center" textAlign="center" mb={4}>
            <Typography variant="h3" fontWeight="bold">
              92% of customers recommend us
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Rating value={4.3} precision={0.1} readOnly />
              <Typography variant="body1">
                4.3 out of 5 stars (55,193 reviews)
              </Typography>
            </Stack>
          </Stack>


          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 3,
              pb: 2,
            }}
          >
            <Paper  
            sx={{ p: 3, borderRadius: 2, Width: 250 }}>
              <Typography fontWeight="bold">
                Evgeni Dyulgerov
              </Typography>
              <Typography>
                about 8 hours ago
              </Typography>
              <Rating value={5} readOnly size="small" sx={{ mt: 1 }} />
              <Typography sx={{ mt: 1 }}>
                "It's a cool platform and easy to use. That by itself is worth 5 stars."
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, borderRadius: 2, Width: 250 }}>
              <Typography fontWeight="bold">
                Mel S
              </Typography>
              <Typography>
                1 day ago
              </Typography>
              <Rating value={5} readOnly size="small" sx={{ mt: 1 }} />
              <Typography sx={{ mt: 1 }}>
                "Really helpful at creating my Resume so it is ATS compatible and creating a Job specific cover letter."
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, borderRadius: 2, Width: 250 }}>
              <Typography fontWeight="bold">
                Richard Johnson
              </Typography>
              <Typography>
                1 day ago
              </Typography>
              <Rating value={4} readOnly size="small" sx={{ mt: 1 }} />
              <Typography sx={{ mt: 1 }}>
                "Good for getting something done quickly when time is short. The AI is helpful for brainstorming ideas..."
              </Typography>
            </Paper>
          </Box>
        </Container>
      </Box>


    </div>
  )
}

export default LandingPage
