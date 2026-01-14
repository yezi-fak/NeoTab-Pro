const el = document.getElementById('weather');

navigator.geolocation.getCurrentPosition(pos => {
  const { latitude, longitude } = pos.coords;
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
    .then(r => r.json())
    .then(d => {
      el.textContent = `${d.current_weather.temperature}°C`;
    })
    .catch(() => el.textContent = '天气失败');
}, () => el.textContent = '定位失败');
