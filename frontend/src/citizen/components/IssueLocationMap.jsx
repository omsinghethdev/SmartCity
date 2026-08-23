import { MapContainer, Marker, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { useMapTiles } from "../../shared/mapTiles";

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

export default function IssueLocationMap({ latitude, longitude, label }) {
  const tiles = useMapTiles();

  if (latitude == null || longitude == null) {
    return <p className="muted">No location was recorded for this report.</p>;
  }

  const position = [latitude, longitude];

  return (
    <div className="issue-map" role="img" aria-label={label ?? "Map of the reported location"}>
      <MapContainer
        center={position}
        zoom={16}
        scrollWheelZoom={false}
        dragging={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url={tiles.url} attribution={tiles.attribution} />
        <Marker position={position} icon={defaultIcon} />
      </MapContainer>
    </div>
  );
}
