import VoiceNavigation from "./VoiceNavigation"
import { AppBar, Container, Toolbar, Grid } from "@mui/material";
import { Link } from "react-router-dom";

function Menu() {


    return (
        <>
            <AppBar position="static" sx={{ backgroundColor: 'orange' }}>
                <Container>
                    <Toolbar >
                        <Grid container sx={{ width: '100%' }} >

                            <Grid size={{ xs: 12, md: 2, lg: 2 }}>
                                <Link to={'/'} style={{  color: 'black' }}>Inicio</Link>
                            </Grid>

                            <Grid size={{ xs: 12, md: 2, lg: 2 }}>
                                <Link to={'/Articulo1'} style={{ color: 'black' }}>Articulo Nº-1</Link>
                            </Grid>

                            <Grid size={{ xs: 12, md: 3, lg: 3 }}>
                                <Link to={'/Articulo2'} style={{ color: 'black' }}>Articulo Nº-2</Link>
                            </Grid>

                            <Grid size={{ xs: 12, md: 3, lg: 3 }}>
                                <Link to={'/Articulo3'} style={{ color: 'black' }}>Articulo Nº-3</Link>
                            </Grid>

                            <Grid size={{ xs: 12, md: 1, lg: 1 }}>
                                <Link to={'/Articulo4'} style={{  color: 'black' }}>Articulo Nº-4</Link>
                            </Grid>

                            <Grid size={{ xs: 12, md: 1, lg: 1 }}>
                                <Link to={'/ArticuloInternacional'} style={{  color: 'black' }}>Articulo Internacional</Link>
                            </Grid>

                        </Grid>
                    </Toolbar >
                </Container>
            </AppBar>

            <VoiceNavigation />
        </>
    );
}

export default Menu