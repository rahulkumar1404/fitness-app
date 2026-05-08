
import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router';
import { getActivities } from '../services/api';
import { Card, CardContent, Grid, Typography } from "@mui/material";
const ActivityList = () => {
    const [activities, setActivities] = useState([]);
    const navigate = useNavigate();

    const fetchActivities = async () => {
        try{
            const response = await getActivities();
            setActivities(response.data);
        }catch (error) {
            console.error("Error fetching activities:", error);
        }
    };

    useEffect(() => {
        fetchActivities();
    }, []);

    return (
        <Grid container spacing={2} sx={{ p: 2 }}>
            {activities.map((activity) => (
                <Grid item xs={4} sm={8} md={12} key={activity.id}>
                    <Card sx={{cursor:'pointer'}}
                          onClick = { () => navigate(`/activities/${activity.id}`)}>
                        <CardContent>
                            <Typography variant="h6">{activity.type}</Typography>
                            <Typography>Duration: {activity.duration} minutes</Typography>
                            <Typography>Calories Burned: {activity.caloriesBurned}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default ActivityList;