import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import type { ReactNode } from 'react';

type AppLayoutProps = {
  children: ReactNode;
  currentPath: string;
};

function AppLayout({ children, currentPath }: AppLayoutProps) {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
      <AppBar position="sticky" sx={{ backgroundColor: '#111827' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 2, py: 1 }}>
            <DirectionsCarFilledRoundedIcon />
            <Typography
              variant="h6"
              sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 0.6 }}
            >
              Auto Showcase
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                href="/"
                variant={currentPath === '/' ? 'outlined' : 'text'}
              >
                Главная
              </Button>
              <Button
                color="inherit"
                href="/table"
                startIcon={<TableChartRoundedIcon />}
                variant={currentPath === '/table' ? 'outlined' : 'text'}
              >
                Таблица
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      {children}
    </Box>
  );
}

export default AppLayout;
