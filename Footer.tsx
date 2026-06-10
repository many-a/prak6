import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function Footer() {
  return (
    <Box component="footer" sx={{ mt: 5, py: 3, bgcolor: '#102f56' }}>
      <Container maxWidth="xl">
        <Typography align="center" sx={{ color: '#dbe9ff' }}>
          2026, Б9123-02.03.03тп, Аленина М.А.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
