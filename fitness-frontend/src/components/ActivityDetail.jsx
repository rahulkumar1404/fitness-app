import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { getActivityById, getActivityDetail } from "../services/api";
import { useParams } from "react-router";

const ActivityDetail = () => {
  const { id } = useParams();
  const [activity, setActivity] = useState(null);

useEffect(() => {
  const fetchActivityDetail = async () => {
    try {
      const [activityRes, recommendationRes] = await Promise.all([
        getActivityById(id),
        getActivityDetail(id)
      ]);
      
      const combined = {
        ...activityRes.data,
        ...recommendationRes.data
      };
      setActivity(combined);
    } catch (error) {
      console.error("Error fetching activity details:", error);
    }
  };

  fetchActivityDetail();
}, [id]);

const rawDate =
  activity?.date ??
  activity?.activityDate ??
  activity?.performedAt ??
  activity?.createdAt;

const parsedDate = rawDate ? new Date(rawDate) : null;
const displayDate =
  parsedDate && !Number.isNaN(parsedDate.getTime())
    ? parsedDate.toLocaleDateString()
    : "N/A";

  if (!activity) {
    return <Typography>Loading...</Typography>;
  }

  const recommendationText =
    typeof activity.recommendation === "string"
      ? activity.recommendation
      : activity.recommendation?.analysis || "No recommendation available.";

  const improvements = Array.isArray(activity.improvements) ? activity.improvements : [];
  const suggestions = Array.isArray(activity.suggestions) ? activity.suggestions : [];
  const safety = Array.isArray(activity.safety) ? activity.safety : [];

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 2 }}>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Activity Details
          </Typography>
            <Typography>Type: {activity.activityType}</Typography>
            <Typography>Duration: {activity.duration} minutes</Typography>
            <Typography>Calories Burned: {activity.caloriesBurned}</Typography>
          <Typography>Date: {displayDate}</Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Recommendation
          </Typography>

          <Typography variant="h6">Analysis</Typography>
          <Typography paragraph>{recommendationText}</Typography>

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Improvements</Typography>
          {improvements.length > 0 ? (
            improvements.map((improvement, index) => (
              <Typography key={index} paragraph>
                {improvement}
              </Typography>
            ))
          ) : (
            <Typography paragraph>No improvements available.</Typography>
          )}

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Suggestions</Typography>
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <Typography key={index} paragraph>
                {suggestion}
              </Typography>
            ))
          ) : (
            <Typography paragraph>No suggestions available.</Typography>
          )}

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Safety Guidelines</Typography>
          {safety.length > 0 ? (
            safety.map((item, index) => (
              <Typography key={index} paragraph>
                {item}
              </Typography>
            ))
          ) : (
            <Typography paragraph>No safety guidelines available.</Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default ActivityDetail;