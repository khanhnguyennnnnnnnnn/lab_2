import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import photoApp from '../../modelData/photoApp';
import {
  AppBar,
  Toolbar,
  Typography
} from '@mui/material';

const TopBar = () => {
  const location = useLocation();
  const params = useParams();
  const [context, setContext] = React.useState('Photo Sharing App');

  React.useEffect(() => {
    const path = location.pathname;
    const userId = params.userId;

    if (path === '/users') {
      setContext('Users');
    } else if (path.startsWith('/users/') && userId) {
      const user = photoApp.userModel(userId);
      if (user) {
        setContext(`${user.first_name} ${user.last_name}`);
      }
    } else if (path.startsWith('/photos/') && userId) {
      const user = photoApp.userModel(userId);
      if (user) {
        setContext(`Photos of ${user.first_name} ${user.last_name}`);
      }
    } else {
      setContext('Photo Sharing App');
    }
  }, [location, params.userId]);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Your Name
        </Typography>
        <Typography variant="h6">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
