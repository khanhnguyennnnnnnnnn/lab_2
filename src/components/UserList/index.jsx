import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import photoApp from '../../modelData/photoApp';

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const userList = photoApp.userListModel();
    setUsers(userList);
  }, []);

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Users
      </Typography>
      <List>
        {users.map((user) => (
          <ListItem key={user._id} disablePadding>
            <ListItemButton component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default UserList;
