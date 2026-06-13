import * as React from 'react';
import { useEffect, useState } from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { useNavigate } from 'react-router-dom';
import Topbar from '../Layout/Topbar';
import Sidebar, { DrawerHeader } from '../Layout/Sidebar';
import { styled } from "styled-components";
import useAuthentication from '../../utils/token';

const AdminRouteContainer = styled.div`
  zoom: 100%;
`;

const useLocalStorage = (key, initialValue) => {

  const [value, setValue] = useState(() => {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

export default function AdminRoute({ children }) {
  useAuthentication(); // use this hook to check if the user is authenticated for all private routes
  const theme = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useLocalStorage('activeItem', 'Dashboard');

  useEffect(() => {
    // Check if token exists in local storage
    const token = localStorage.getItem('token');
    if (!token) {
      // If token does not exist, redirect user to "/home"
      navigate('/home');
    }
  }, []);

  const handleItemClick = (itemName) => {
    //alert(itemName)
    setActiveItem(itemName);
    let siteUrl = '';
    switch(itemName){
      case "Dashboard":
        siteUrl = itemName.toLowerCase().replace(/\s/g, '');
        break;
      case 'Update Store':
        siteUrl = 'dashboard/update/v1';
        break;
      case 'Subscriptions':
        siteUrl = 'subscriptions';
        break;
      case 'Edit':
          siteUrl = 'dashboard/edit';
          break;
      case 'Calendar':
          siteUrl = 'dashboard/calendaly';
    }
    navigate('/' + siteUrl)
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  useEffect(() => {
  }, [activeItem])
  return (
    <AdminRouteContainer>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <Topbar open={open} handleDrawerOpen={handleDrawerOpen} />
        <Sidebar
          open={open}
          theme={theme}
          activeItem={activeItem}
          handleItemClick={handleItemClick}
          handleDrawerClose={handleDrawerClose} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          {children}
        </Box>
      </Box>
    </AdminRouteContainer>
  );
}