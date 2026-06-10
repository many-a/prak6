import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { useNavigate } from 'react-router-dom';

const gallery = {
  hero: { image: '/cars/toyota-supra.jpg', alt: 'Toyota Supra', carId: 'toyota-supra' },
  sideTop: { image: '/cars/toyota-corolla.jpg', alt: 'Toyota Corolla', carId: 'toyota-corolla' },
  sideBottom: { image: '/cars/bmw-m5.jpg', alt: 'BMW M5 F90', carId: 'bmw-m5-f90' },
  bottom: { image: '/cars/road-shot.jpg', alt: 'Car road shot', carId: 'road-shot' },
};

const imageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

function Gallery() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="xl" sx={{ mt: 1 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box
            onClick={() => navigate(`/cars/${gallery.hero.carId}`)}
            sx={{ display: 'block', cursor: 'pointer', height: { xs: 240, md: 390 }, borderRadius: 2, overflow: 'hidden' }}
          >
            <Box component="img" src={gallery.hero.image} alt={gallery.hero.alt} loading="eager" decoding="async" sx={imageStyle} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Grid container spacing={2} sx={{ height: '100%', flexDirection: 'column' }}>
            <Grid size={{ xs: 12 }} sx={{ flex: 1 }}>
              <Box
                onClick={() => navigate(`/cars/${gallery.sideTop.carId}`)}
                sx={{ display: 'block', cursor: 'pointer', height: { xs: 180, md: 187 }, borderRadius: 2, overflow: 'hidden' }}
              >
                <Box component="img" src={gallery.sideTop.image} alt={gallery.sideTop.alt} loading="eager" decoding="async" sx={imageStyle} />
              </Box>
            </Grid>
            <Grid size={{ xs: 12 }} sx={{ flex: 1 }}>
              <Box
                onClick={() => navigate(`/cars/${gallery.sideBottom.carId}`)}
                sx={{ display: 'block', cursor: 'pointer', height: { xs: 180, md: 187 }, borderRadius: 2, overflow: 'hidden' }}
              >
                <Box component="img" src={gallery.sideBottom.image} alt={gallery.sideBottom.alt} loading="lazy" decoding="async" sx={imageStyle} />
              </Box>
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box
            onClick={() => navigate(`/cars/${gallery.bottom.carId}`)}
            sx={{ display: 'block', cursor: 'pointer', height: { xs: 200, md: 280 }, borderRadius: 2, overflow: 'hidden' }}
          >
            <Box component="img" src={gallery.bottom.image} alt={gallery.bottom.alt} loading="lazy" decoding="async" sx={imageStyle} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Gallery;
