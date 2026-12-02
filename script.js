let map;
let placemark;

ymaps.ready(() => {
  if (!navigator.geolocation) {
    alert("Геолокация не поддерживается вашим браузером.");
    return;
  }

  navigator.geolocation.watchPosition(
    (position) => {
      const userLocation = [
        position.coords.latitude,
        position.coords.longitude
      ];

      document.getElementById("coords").innerText =
        `Latitude: ${userLocation[0].toFixed(5)}, Longitude: ${userLocation[1].toFixed(5)}`;

      if (!map) {
        map = new ymaps.Map("map", {
          center: userLocation,
          zoom: 16,
          controls: ['zoomControl', 'geolocationControl']
        });

        placemark = new ymaps.Placemark(
          userLocation,
          { hintContent: "Вы здесь", balloonContent: "Ваше текущее положение" },
          { preset: "islands#blueCircleDotIcon" }
        );

        map.geoObjects.add(placemark);
      } else {
        placemark.geometry.setCoordinates(userLocation);
        map.panTo(userLocation, { flying: true });
      }
    },
    (error) => {
      console.error("Ошибка геолокации:", error);
      document.getElementById("coords").innerText = "Ошибка доступа к геопозиции: " + error.message;
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10000
    }
  );
});
