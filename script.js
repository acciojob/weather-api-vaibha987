document.getElementById('btn').addEventListener('click', function() {
    const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
    const city = 'London';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            const weatherDescription = data.weather[0].description;
            document.getElementById('para').innerText = `Current weather in London: ${weatherDescription}`;
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
});