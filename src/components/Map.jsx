import { MapContainer,Polyline, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useSelector } from "react-redux";
import PlaneMarker from "./PlaneMarker";
import Modal from "./Modal";
import { useCallback, useState } from "react";
import AirportMarker from "./AirportMarker";
const Map = () => {
  const [detailId, setDetailId] = useState(null);

  const { flights, searchTerm } = useSelector((store) => store.flightReducer);

  const { loading, info, route } = useSelector((store) => store.detailReducer);

  const filtredFlights = searchTerm
    ? flights.filter((i) =>
        i.callsign.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : flights;

  const close = useCallback(() => setDetailId(null), []);
  return (
    <>
      <MapContainer
        center={[38.954785, 35.445834]}
        zoom={13}
        scrollWheelZoom={true}
        className="h-[calc(100vh-74px)]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filtredFlights.map((flight) => (
          <PlaneMarker
            flight={flight}
            key={flight.id}
            detailId={detailId}
            setDetailId={setDetailId}
          />
        ))}
        {!loading && detailId && info && info?.airport?.origin && (
          <AirportMarker title="Kalkış" info={info.airport.origin} />
        )}
        {!loading && detailId && info && info?.airport?.destination && (
          <AirportMarker title="İniş" info={info.airport.destination} />
        )}
        {!loading && detailId && route && <Polyline positions={route} />}
      </MapContainer>

      <Modal detailId={detailId} close={close} pathOptions={{color:"#4f39f6" }} />
    </>
  );
};

export default Map;
