 mapboxgl.accessToken = maptoken;

 const map = new mapboxgl.Map({
     container: 'map', // container ID

     center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
     zoom: 10 // starting zoom


 });
 map.setStyle('mapbox://styles/mapbox/MAPBOX_STREETS'); // or any valid style

 const marker1 = new mapboxgl.Marker({ color: "red" })
     .setLngLat(coordinates)
     .addTo(map)
     .setPopup(new mapboxgl.Popup({ offset: 25, })
         .setHTML(`<h5>${listlocation}</h5>
            <p>Exact location provided after booking</p>`)
         .setMaxWidth("300px")
         .addTo(map));