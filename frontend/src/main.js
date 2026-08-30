import {
  CzmlDataSource,
  Terrain,
  Viewer,
  Ion
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
import "./style.css";
import {cors} from "cors"

Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJlZTM0NjkwMy0wYzBmLTRjY2UtOTIxMC1iMzZiYjBhZjQ1YzUiLCJpZCI6MzE0MDU5LCJpYXQiOjE3NTA0MTkwMTF9.6Zd6puP6ALjeI_n1y3PcvoxQUY-Pu_t037dqczbSjoA"

// Initialize the Cesium Viewer in the HTML element with the `cesiumContainer` ID.
const viewer = new Viewer("cesiumContainer", {
  terrain: Terrain.fromWorldTerrain({requestVertexNormals: true, requestWaterMask: true}),
  baseLayerPicker: false,
});

viewer.scene.globe.enableLighting = true;
viewer.entities.add(CzmlDataSource.load(''))

export { viewer }