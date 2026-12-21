"use client";
import {MapContainer,TileLayer,Marker,Popup} from "react-leaflet";
import L from "leaflet";
const icon=L.divIcon({className:"",html:'<span style="display:block;background:#087e83;color:white;padding:7px;border-radius:20px">HD</span>',iconSize:[34,34]});
export default function ShopMap({lat,lng,name}:{lat:number;lng:number;name:string}){return <MapContainer className="map" center={[lat,lng]} zoom={16}><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Marker position={[lat,lng]} icon={icon}><Popup>{name}</Popup></Marker></MapContainer>}
