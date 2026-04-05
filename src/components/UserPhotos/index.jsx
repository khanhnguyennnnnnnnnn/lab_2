import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip
} from '@mui/material';
import photoApp from '../../modelData/photoApp';

const UserPhotos = () => {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [owner, setOwner] = useState(null);

  useEffect(() => {
    const photoList = photoApp.photoOfUserModel(userId);
    setPhotos(photoList);
    const ownerUser = photoApp.userModel(userId);
    setOwner(ownerUser);
  }, [userId]);

  if (photos.length === 0) {
    return <Typography>No photos found.</Typography>;
  }

  const fullName = owner ? `${owner.first_name} ${owner.last_name}` : '';

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Photos of {fullName}
      </Typography>
      <Grid container spacing={3}>
        {photos.map((photo) => (
          <Grid item xs={12} sm={6} md={4} key={photo._id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={`/images/${photo.file_name}`}
                alt="Photo"
              />
              <CardContent>
                <Chip label={photo.date_time.toLocaleString()} size="small" />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {photo.date_time.toLocaleDateString()} {photo.date_time.toLocaleTimeString()}
                </Typography>
                <Typography gutterBottom variant="h6">
                  Comments ({photo.comments.length})
                </Typography>
                <List dense>
                  {photo.comments.map((comment) => (
                    <React.Fragment key={comment._id}>
                      <ListItem>
                        <ListItemText
                          primary={
                            <>
                              <Link to={`/users/${comment.user._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                {`${comment.user.first_name} ${comment.user.last_name}`}
                              </Link>
                            </>
                          }
                          secondary={
                            <>
                              <Typography component="span" variant="body2" color="text.primary">
                                {comment.date_time.toLocaleString()}
                              </Typography>
                              <br />
                              {comment.comment}
                            </>
                          }
                        />
                      </ListItem>
                      <Divider variant="inset" component="li" />
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default UserPhotos;
