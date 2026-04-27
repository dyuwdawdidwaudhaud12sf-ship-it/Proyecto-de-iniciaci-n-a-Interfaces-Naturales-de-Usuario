import Menu from "../Components/Menu"
import { Divider, Typography } from "@mui/material"
import VoiceNavigation from "../Components/VoiceNavigation"

function Home() {


    return (
        <>
            <Menu />
            <VoiceNavigation />
            <Typography variant="h1">VOICE NEWS</Typography>
            <Divider />
            <Divider />
            <img src={"/IMGS/voice.jpg"} />
            <Typography variant="h3" style={{ margin: '20px' }}>Lee y interactua con nuestros articulos surrealistas con el poder de tu voz.</Typography>
        </>
    );
}

export default Home