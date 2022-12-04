
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import style from '../../styles/Home.module.css'
import Script from 'next/script'

function Map() {
  return (
    <>
    <MapContainer className={style.map} center={[35.692360, 51.414131]} zoom={73} scrollWheelZoom={true}>
        <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[35.692360, 51.414131]} />
    </MapContainer>

    </>
  )
}

export default Map
