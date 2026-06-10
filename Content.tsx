import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

interface VerticalCardData {
  carId: string;
  title: string;
  text: string;
  image: string;
  imageFirst?: boolean;
}

interface SideCardData {
  carId: string;
  title: string;
  text: string;
  image: string;
}

const topLeft: VerticalCardData[] = [
  {
    carId: 'toyota-corolla',
    title: 'Toyota Corolla',
    text: 'я езжу на своей машине с 18 лет, и она справляется со своими задачами на 5+. Появившись в 1966 году, модель под названием Corolla к 1997 году стала одним из самых продаваемых автомобилей в истории. С 1968 года в производство была запущена модель Toyota Sprinter.',
    image:
      '/cars/toyota-corolla.jpg',
  },
  {
    carId: 'toyota-supra',
    title: 'Toyota Supra',
    text: 'Тридцать лет назад, в эпоху Porsche 911 серии 993, японские инженеры представили автомобиль, который и сегодня способен бросить вызов современным спорткарам. Toyota Supra четвёртого поколения (A80) стала не просто иконой видеоигр и кино, а подлинным феноменом автопрома.',
    image: '/cars/toyota-supra.jpg',
    imageFirst: true,
  },
];

const topCenter: VerticalCardData[] = [
  {
    carId: 'toyota-mark2',
    title: 'Toyota Mark2',
    text: 'Даже сейчас в 2024 году можно встретить как молодого парня/девушку на такой лайбе, так и более старшее поколение, которые до сих пор получают удовольствие от использования этого авто! Конечно очень часто эти авто разбивали в ДТП, наматывали на столбы и тд',
    image: '/cars/toyota-mark2.jpg',
  },
  {
    carId: 'bmw-m5-f90',
    title: 'BMW M5 F90',
    text: 'По сравнению с силовым агрегатом предыдущей модели, инженеры M значительно переделали эту электростанцию: новые турбокомпрессоры с охладителями зарядного воздуха и повышенным давлением впрыска гарантируют большую максимальную мощность.',
    image: '/cars/bmw-m5.jpg',
    imageFirst: true,
  },
];

const sideCards: SideCardData[] = [
  {
    carId: 'bmw-m5-f90',
    title: 'BMW M5 F90',
    text: 'BMW M5 F90 оснащен 4,4-литровым V8. По сравнению с силовым агрегатом предыдущей модели, инженеры M значительно переделали электростанцию: новые турбокомпрессоры с охладителями зарядного воздуха и повышенным давлением впрыска гарантируют большую максимальную мощность.',
    image: '/cars/bmw-m5.jpg',
  },
  {
    carId: 'bmw-m5-f90',
    title: 'BMW M5 F90',
    text: 'BMW M5 F90 оснащен 4,4-литровым V8. По сравнению с силовым агрегатом предыдущей модели, инженеры M значительно переделали электростанцию: новые турбокомпрессоры с охладителями зарядного воздуха и повышенным давлением впрыска гарантируют большую максимальную мощность.',
    image: '/cars/bmw-m5.jpg',
  },
  {
    carId: 'bmw-m5-f90',
    title: 'BMW M5 F90',
    text: 'BMW M5 F90 оснащен 4,4-литровым V8. По сравнению с силовым агрегатом предыдущей модели, инженеры M значительно переделали электростанцию: новые турбокомпрессоры с охладителями зарядного воздуха и повышенным давлением впрыска гарантируют большую максимальную мощность.',
    image: '/cars/bmw-m5.jpg',
  },
  {
    carId: 'bmw-m5-f90',
    title: 'BMW M5 F90',
    text: 'BMW M5 F90 оснащен 4,4-литровым V8. По сравнению с силовым агрегатом предыдущей модели, инженеры M значительно переделали электростанцию: новые турбокомпрессоры с охладителями зарядного воздуха и повышенным давлением впрыска гарантируют большую максимальную мощность.',
    image: '/cars/bmw-m5.jpg',
  },
];

function VerticalCard({ item, bg }: { item: VerticalCardData; bg: string }) {
  const navigate = useNavigate();
  const imageBlock = (
    <Box
      component="img"
      src={item.image}
      alt={item.title}
      loading={item.imageFirst ? 'eager' : 'lazy'}
      decoding="async"
      sx={{
        width: '78%',
        height: 140,
        objectFit: 'cover',
        borderRadius: 6,
        mx: 'auto',
        mt: item.imageFirst ? 0 : 1.5,
        mb: item.imageFirst ? 1.5 : 0,
      }}
    />
  );

  return (
    <Box
      sx={{
        backgroundColor: bg,
        borderRadius: 3,
        p: 2.5,
        minHeight: { xs: 420, md: 480 },
        height: { md: 480 },
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {item.imageFirst && (
        <Box sx={{ cursor: 'pointer' }} onClick={() => navigate(`/cars/${item.carId}`)}>
          {imageBlock}
        </Box>
      )}
      <Typography variant="h4" sx={{ textAlign: 'center', fontWeight: 700, fontSize: 44 / 2 }}>
        {item.title}
      </Typography>
      <Typography sx={{ mt: 1.5, fontSize: 20 / 2, lineHeight: 1.45, textAlign: 'justify', flexGrow: 1 }}>
        {item.text}
      </Typography>
      {!item.imageFirst && (
        <Box sx={{ cursor: 'pointer' }} onClick={() => navigate(`/cars/${item.carId}`)}>
          {imageBlock}
        </Box>
      )}
      <Box sx={{ textAlign: 'right', mt: 1.5 }}>
        <Link
          component={RouterLink}
          to={`/cars/${item.carId}`}
          underline="always"
          sx={{ fontSize: 20 / 2 }}
        >
          Подробнее»
        </Link>
      </Box>
    </Box>
  );
}

function SideRow({ item, bg }: { item: SideCardData; bg: string }) {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        backgroundColor: bg,
        borderRadius: 3,
        px: 1.25,
        py: 0.9,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '140px 150px 1fr' },
        gap: 1.25,
        alignItems: 'start',
        minHeight: { xs: 220, md: 231 },
      }}
    >
      <Box
        sx={{ display: 'block', lineHeight: 0, cursor: 'pointer' }}
        onClick={() => navigate(`/cars/${item.carId}`)}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          sx={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }}
        />
      </Box>
      <Typography sx={{ fontWeight: 700, fontSize: 22 / 2, lineHeight: 1.2, pr: 1 }}>{item.title}</Typography>
      <Box>
        <Typography sx={{ fontSize: 20 / 2, lineHeight: 1.45, textAlign: 'justify' }}>{item.text}</Typography>
        <Box sx={{ textAlign: 'left', mt: 0.75 }}>
          <Link
            component={RouterLink}
            to={`/cars/${item.carId}`}
            underline="always"
            sx={{ fontSize: 20 / 2 }}
          >
            Подробнее»
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

function Content() {
  const topBg = '#8b7f63';
  const bottomBg = '#cbabd0';
  const brownVerticalCards = [topLeft[0], topCenter[0]];
  const pinkVerticalCards = [topLeft[1], topCenter[1]];
  const brownSideCards = sideCards.slice(0, 2);
  const pinkSideCards = sideCards.slice(2, 4);

  const renderGroup = (
    verticalCards: [VerticalCardData, VerticalCardData],
    horizontalCards: [SideCardData, SideCardData],
    bg: string,
  ) => (
    <Grid container spacing={2.2} sx={{ alignItems: 'stretch' }}>
      <Grid size={{ xs: 12, md: 3 }}>
        <VerticalCard item={verticalCards[0]} bg={bg} />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <VerticalCard item={verticalCards[1]} bg={bg} />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2, height: '100%' }}>
          <SideRow item={horizontalCards[0]} bg={bg} />
          <SideRow item={horizontalCards[1]} bg={bg} />
        </Box>
      </Grid>
    </Grid>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
        {renderGroup(
          [brownVerticalCards[0], brownVerticalCards[1]],
          [brownSideCards[0], brownSideCards[1]],
          topBg,
        )}
        {renderGroup(
          [pinkVerticalCards[0], pinkVerticalCards[1]],
          [pinkSideCards[0], pinkSideCards[1]],
          bottomBg,
        )}
      </Box>
    </Container>
  );
}

export default Content;
