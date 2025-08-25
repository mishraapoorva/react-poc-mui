import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import { recentPagesData, favoritePagesData, blogData } from './data';
import Fuse from 'fuse.js';
import Paper from '@mui/material/Paper';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const allLinks = {
    recent: recentPagesData.map(item => ({...item, type: 'page'})),
    favorites: favoritePagesData.map(item => ({...item, type: 'page'})),
    blog: blogData.map(item => ({...item, type: 'blog'}))
}

export default function QuickLinks() {
  const [value, setValue] = React.useState(0);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [viewMode, setViewMode] = React.useState('thumbnail'); // thumbnail or list

  const fuseOptions = {
    keys: ['title', 'page'],
  };

  const fuseRecent = new Fuse(allLinks.recent, fuseOptions);
  const fuseFavorites = new Fuse(allLinks.favorites, fuseOptions);
  const fuseBlog = new Fuse(blogData, fuseOptions);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleViewModeChange = (event) => {
    setViewMode(event.target.checked ? 'list' : 'thumbnail');
  };

  const getFilteredData = (data, fuse) => {
      if (!searchQuery) return data;
      return fuse.search(searchQuery).map(result => result.item);
  }

  const recentResults = getFilteredData(allLinks.recent, fuseRecent);
  const favoritesResults = getFilteredData(allLinks.favorites, fuseFavorites);
  const blogResults = getFilteredData(allLinks.blog, fuseBlog);

  const renderItems = (items) => {
      if(viewMode === 'list'){
          return (
            <ul>
                {items.map(item => <li key={item.id}>{item.title || item.page}</li>)}
            </ul>
          )
      }
      // Thumbnail view
      return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {items.map(item => (
                <Paper key={item.id} sx={{p: 2, width: 150, height: 100}}>
                    <Typography>{item.title || item.page}</Typography>
                </Paper>
            ))}
        </Box>
      )
  }

  return (
    <Box sx={{ width: '100%' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <TextField
                label="Search Quick Links"
                variant="outlined"
                value={searchQuery}
                onChange={handleSearchChange}
                sx={{ mb: 2, width: '50%' }}
            />
            <FormControlLabel
                control={<Switch checked={viewMode === 'list'} onChange={handleViewModeChange} />}
                label="List View"
            />
        </Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Recent" />
          <Tab label="Favorites" />
          <Tab label="Blog" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {renderItems(recentResults)}
      </TabPanel>
      <TabPanel value={value} index={1}>
        {renderItems(favoritesResults)}
      </TabPanel>
      <TabPanel value={value} index={2}>
        {renderItems(blogResults)}
      </TabPanel>
    </Box>
  );
}
