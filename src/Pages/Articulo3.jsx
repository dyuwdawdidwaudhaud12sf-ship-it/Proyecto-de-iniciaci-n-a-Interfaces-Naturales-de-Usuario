import Menu from "../Components/Menu"
import { Divider, Typography } from "@mui/material"
import VoiceNavigation from "../Components/VoiceNavigation"

function Articulo3() {


    return (
        <>
            <Menu />
            <VoiceNavigation />
            <Typography variant="h1">VOICE NEWS</Typography>
            <Divider />
            <Typography variant="h3">Atraca una tienda en Zaragoza y acaba haciendo de dependiente vendiendo croissants</Typography>
            <Divider />
            <img src={"/IMGS/articulo3.png"} />
            <Typography variant="h5" style={{ margin: '20px' }}>Seguro que las dependientas de la tienda de frutos secos El Rincón de Zaragoza todavía no dan crédito a lo que padecieron el fin de semana: un ladrón atracó la tienda y terminó vendiendo croissants en el mostrador, como si fuese un dependiente más. Sucedió el pasado fin de semana: un hombre vestido totalmente de negro entró en la tienda de frutos secos, en el zaragozano barrio de Las Fuentes, a primera hora de la mañana y amenazó a las dos dependientas que estaban trabajando con un cuchillo, para posteriormente encerrarlas en el almacén del comercio. Las mujeres consiguieron salir de la tienda por la puerta de atrás, pero cuando salieron de la trastienda se llevaron una inesperada sorpresa: una clienta había entrado en la tienda, y el ladrón estaba detrás del mostrador vendiéndole un zumo y unos croissants, como si fuese un dependiente más.</Typography>
            <Typography variant="h5" style={{ margin: '20px' }}>“Yo estaba colocando unas chocolatinas y mi compañera, el pan”, cuenta Sara, una de las dependientas, a El Periódico de Aragón, “Vi que se acercaba a ella, le ponía el arma en la cadera y nos pedía el dinero de la caja. En un momento, decidió meternos por la fuerza en el almacén”. Sin embargo, tal y como cuenta la dependienta, el ladrón no contó con dos pequeños detalles que frustraron su atraco: el primero, que las jóvenes tenían las taquillas ahí dentro con sus teléfonos móviles, por lo que avisaron a la policía; y segundo, que el almacén tenía una puerta trasera que daba a la calle, por la que se escaparon en cuanto tuvieron la oportunidad.</Typography>
            <Typography variant="h5" style={{ margin: '20px' }}>
                El almacén tenía una puerta trasera, por la que escaparon.
                Las dos mujeres fueron corriendo a la tienda que tenían enfrente para avisar al personal, y se encontraron con la sorpresa al mirar a través del escaparate, con el hombre ejerciendo de dependiente. Por lo que alcanzaron a ver, el ladrón cobró a la clienta dos euros por un zumo y los croissants, un precio totalmente inventado para salir del paso. Cuando la clienta se fue, el hombre se escapó de la tienda con su inesperado botín: los dos euros que había cobrado por su ‘trabajo’. No consiguió hacerse con el dinero de la caja por el sistema de seguridad que tiene esta cadena de establecimientos, que impide esta clase de robos.</Typography>
            <Typography variant="h5" style={{ margin: '20px' }}>El autor del peculiar robo fue detenido por la policía poco después, gracias a la información obtenida por parte de los testigos y las cámaras de seguridad. Según informa el medio local, el hombre, de 47 años, ha negado los hechos, pero es un viejo conocido de las fuerzas del orden de la ciudad por delitos similares.</Typography>
        </>
    );
}

export default Articulo3