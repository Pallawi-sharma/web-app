import React, { useEffect, useRef } from "react";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import Graphic from "@arcgis/core/Graphic";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import Home from "@arcgis/core/widgets/Home.js";

const ApplicationMap = ({ applications, highlightedId, setHighlightedId }) => {
  const mapRef = useRef(null);
  const viewRef = useRef(null);
  const graphicsLayerRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = new Map({ basemap: "satellite" });
    const view = new MapView({
      container: mapRef.current,
      map,
      center: [77.2, 28.6],
      zoom: 5,
    });

    const graphicsLayer = new GraphicsLayer();
    map.add(graphicsLayer);

    viewRef.current = view;
    graphicsLayerRef.current = graphicsLayer;

    view.on("pointer-move", async (event) => {
      const response = await view.hitTest(event);
      const result = response.results.find(
        (r) => r.graphic && r.graphic.attributes?.id
      );

      if (result) {
        const hoveredId = result.graphic.attributes.id;
        setHighlightedId(hoveredId);
      } else {
        setHighlightedId(null); 
      }
    });

    const homeBtn = new Home({
      view: view,
    });
    view.ui.add(homeBtn, "top-left");
    return () => {
      view.destroy();
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    const layer = graphicsLayerRef.current;
    if (!view || !layer) return;

    layer.removeAll();

    let highlightPoint = null;

    applications.forEach((app) => {
      if (!app.location) return;

      const point = {
        type: "point",
        latitude: app.location[1],
        longitude: app.location[0],
      };

      const symbol = {
        type: "simple-marker",
        color: app.id === highlightedId ? "red" : "blue",
        size: "10px",
      };

      if (app.id === highlightedId) {
        highlightPoint = point; 
      }

      const graphic = new Graphic({
        geometry: point,
        symbol,
        attributes: { id: app.id },
        popupTemplate: {
          title: app.title,
          content: `Status: ${app.status}`,
        },
      });

      layer.add(graphic);
    });

    if (highlightPoint) {
      view
        .goTo({
          center: [highlightPoint.longitude, highlightPoint.latitude],
          zoom: 5,
        })
        .catch(() => {});
    }
  }, [applications, highlightedId]);

  return <div className="map-container" ref={mapRef} />;
};

export default React.memo(ApplicationMap);
