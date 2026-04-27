import { useEffect } from 'react'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import { useNavigate } from 'react-router-dom'

function VoiceNavigation() {
    const Navega = useNavigate()

    const commands = [
        { command: 'inicio', callback: () => Navega('/') },
        { command: 'artículo 1', callback: () => Navega('/Articulo1') },
        { command: 'artículo 2', callback: () => Navega('/Articulo2') },
        { command: 'artículo 3', callback: () => Navega('/Articulo3') },
        { command: 'artículo 4', callback: () => Navega('/Articulo4') },
        { command: 'artículo internacional', callback: () => Navega('/ArticuloInternacional') },
        { command: 'baja', callback: () => window.scrollBy(0, window.innerHeight) },
        { command: 'sube', callback: () => window.scrollBy(0, -window.innerHeight) },
    ]

    const { browserSupportsSpeechRecognition } = useSpeechRecognition({ commands })

    useEffect(() => {
        SpeechRecognition.startListening({ continuous: true })
    }, [])

    if (!browserSupportsSpeechRecognition) {
        return <span>El navegador no soporta el reconocimiento de voz</span>
    }
    return (
        <>
        </>
    )
}

export default VoiceNavigation