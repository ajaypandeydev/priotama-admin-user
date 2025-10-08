
/* eslint-disable no-unused-vars */
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Container,
  Avatar,
} from "@mui/material";
import { MdLocationOn } from "react-icons/md";
import { AuthContext } from "../../context/AuthContext";
import { getUserProfiles } from "../../components/HomeComponents/UserProfileRecommendations";

export default function ProfileCard() {
  const { id } = useParams();
  const { isLogged } = useContext(AuthContext);

  const profiles = getUserProfiles();
  const profile = profiles.find((p) => p.id === parseInt(id));

  if (!isLogged) {
    return (
      <Container sx={{ textAlign: "center", py: 8 }}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: 4,
            p: 6,
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight={700} mb={2}>
            🔒 Access Restricted
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Please login to view profile details
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!profile) {
    return (
      <Container sx={{ textAlign: "center", py: 8 }}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)",
            borderRadius: 4,
            p: 6,
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight={700} mb={2}>
            🚫 Profile Not Found
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            The profile you're looking for doesn't exist
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Card
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          borderRadius: 4,
          boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
          overflow: "hidden",
        }}
      >
        {/* Left Side - Image */}
        <Box
          sx={{
            flex: 1,
            minWidth: { xs: "100%", md: "40%" },
            borderRadius: "20px", fontWeight: "bold",
            background: "linear-gradient(250deg,#B3E5FC 0%,#C8E6C9 100%)",
             color: "#262626", "&:hover": { transform: "scale(1.05)", boxShadow: "0 6px 15px rgba(0,0,0,0.2)" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 2,
          }}
        >
          <CardMedia
            component="img"
            image={profile.profileImage}
            alt={profile.name}
            sx={{
              width: "100%",
              height: "100%",
              maxHeight: 500,
              objectFit: "cover",
              borderRadius: { xs: 3, md: "0px" },
            }}
          />
        </Box>

        {/* Right Side - Details */}
        <CardContent
          sx={{
            flex: 2,
            p: { xs: 3, md: 5 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {/* Name */}
          <Typography
            variant="h3"
            fontWeight={700}
            sx={{
              mb: 1,
              background: "linear-gradient(135deg, #F75270, #667eea)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {profile.name}
          </Typography>

          {/* Age Chip */}
          <Chip
            label={`${profile.age} years`}
            sx={{
              mb: 3,
              px: 2,
              py: 1,
              fontWeight: 600,
              background: "linear-gradient(45deg, #FFE4EC, #F8F4FF)",
              color: "#F75270",
              borderRadius: "20px",
              width: "fit-content",
            }}
          />

          {/* Location */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 3,
            }}
          >
            <Box
              sx={{
                p: 1,
                borderRadius: "50%",
                background: "linear-gradient(45deg, #F75270, #FF7B7B)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MdLocationOn color="white" size={20} />
            </Box>
            <Typography variant="h6" fontWeight={600} sx={{ color: "#444" }}>
              {profile.location}
            </Typography>
          </Box>

          {/* Short Bio / Extra Info */}
          <Typography variant="body1" sx={{ color: "#555", lineHeight: 1.7 }}>
            {/* {profile.bio || "This user has not added a bio yet."} */}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}