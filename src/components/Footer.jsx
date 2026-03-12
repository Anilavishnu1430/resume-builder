import React from 'react'
import { Box } from "@mui/material";
import { Container } from "@mui/material";
import { Stack } from "@mui/material";
import { Typography } from "@mui/material";
import { Link } from "@mui/material";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import Divider from '@mui/material/Divider';


function Footer() {
  return (
    <div>
      <Box
        sx={{
          backgroundColor: "#4B0082",
          color: "white",
          py: 4,
          mt: "auto",
        }}
      >
        <Container maxWidth="lg">

          <Stack
            direction={{ md: "row" }}
            spacing={4}
            justifyContent="space-between"
          >

            <Stack spacing={8} alignItems="center">
              <Typography variant="h4" color="white">
                Resume Builder
              </Typography>

              <Stack direction="row" spacing={3} justifyContent="center">
                <FacebookIcon />
                <InstagramIcon />
                <YouTubeIcon />
                <LinkedInIcon />
              </Stack>
            </Stack>


            <Stack spacing={1}>
              <Typography variant="h6">RESUME</Typography>
              <Link href="#" underline="hover" color="white">AI Resume Builder</Link>
              <Link href="#" underline="hover" color="white">ATS Scorer</Link>
              <Link href="#" underline="hover" color="white">Resume Examples</Link>
              <Link href="#" underline="hover" color="white">Resume Templates</Link>
              <Typography variant="h6" sx={{ mt: 5 }}>COVER LETTER</Typography>
              <Link href="#" underline="hover" color="white">Cover Letter Examples</Link>
              <Link href="#" underline="hover" color="white">Cover Letter Templates</Link>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="h6">JOB SEEKERS</Typography>
              <Link href="#" underline="hover" color="white">Job Search</Link>
              <Typography variant="h6" sx={{ mt: 2 }}>RESOURCES</Typography>
              <Link href="#" underline="hover" color="white">Blog</Link>
              <Link href="#" underline="hover" color="white">Resume Help</Link>
              <Link href="#" underline="hover" color="white">Job Interview</Link>
              <Link href="#" underline="hover" color="white">Career</Link>
              <Link href="#" underline="hover" color="white">Writing A Resume</Link>
              <Link href="#" underline="hover" color="white">Writing A Cover Letter</Link>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="h6">OUR COMPANY</Typography>
              <Link href="#" underline="hover" color="white">About Us</Link>
              <Link href="#" underline="hover" color="white">Pricing</Link>
              <Link href="#" underline="hover" color="white">Updates</Link>
              <Link href="#" underline="hover" color="white">Sponsorship Program</Link>
              <Link href="#" underline="hover" color="white">Media Kit</Link>
              <Link href="#" underline="hover" color="white">Affiliates</Link>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="h6">SUPPORT</Typography>
              <Link href="#" underline="hover" color="white">FAQ</Link>
              <Link href="#" underline="hover" color="white">Contact Us</Link>
              <Link href="#" underline="hover" color="white">Terms Of Service</Link>
              <Link href="#" underline="hover" color="white">Privacy</Link>
              <Link href="#" underline="hover" color="white">Right Of Withdrawal</Link>
              <Link href="#" underline="hover" color="white">Do Not Sell, Do Not Share</Link>
              <Link href="#" underline="hover" color="white">Your Privacy Choices</Link>
            </Stack>
          </Stack>

        </Container>
      <Divider sx={{ bgcolor: "white", mt:5 }}/>
       <Typography sx={{textAlign: "center", mt:5}} >© 2026, Bold Limited. All rights reserved.</Typography>
      </Box>

    </div>
  )
}

export default Footer
