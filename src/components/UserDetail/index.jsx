import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Button
} from '@mui/material';
import photoApp from '../../modelData/photoApp';

const UserDetail = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const foundUser = photoApp.userModel(userId);
    setUser(foundUser);
  }, [userId]);

  if (!user) {
    return <Typography>Loading...</Typography>;
  }

  const fullName = `${user.first_name} ${user.last_name}`;

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        {fullName}
      </Typography>
      <Card>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1"><strong>Location:</strong> {user.location}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1"><strong>Occupation:</strong> {user.occupation}</Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body1"><strong>Description:</strong> {user.description}</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Button component={Link} to={`/photos/${userId}`} variant="contained" sx={{ mt: 2 }}>
        View {fullName}'s Photos
      </Button>
    </div>
  );
};

export default UserDetail;
