import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';

type NavbarProps = {
  active?: 'home' | 'details' | 'filter' | 'charts' | 'none';
};

const navItems = [
  { label: 'Главная', to: '/', active: 'home' },
  { label: 'Моя машина', to: '/cars/toyota-corolla', active: 'details' },
  { label: 'Фильтр и сортировка', to: '/filter-sort', active: 'filter' },
  { label: 'Визуализация', to: '/charts', active: 'charts' },
] as const;

function Navbar({ active = 'home' }: NavbarProps) {
  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: 'transparent', py: 2 }}>
      <Container maxWidth="xl">
        <Toolbar
          sx={{
            bgcolor: '#ffffff',
            borderRadius: 2,
            border: '1px solid #d6dde8',
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#0c3b70' }}>
            Auto Stories
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={RouterLink}
                to={item.to}
                variant={item.active === active ? 'contained' : 'text'}
                sx={{
                  color: item.active === active ? '#ffffff' : '#0c3b70',
                  bgcolor: item.active === active ? '#1d4f91' : 'transparent',
                  '&:hover': {
                    bgcolor: item.active === active ? '#163d70' : '#edf3fb',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
